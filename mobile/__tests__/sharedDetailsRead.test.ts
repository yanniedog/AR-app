import { shareDetailsRead, type DetailsReadProgress } from '../src/data/sharedDetailsRead';

it('joins concurrent reads of one edition, forwards checkpoints and releases completed or failed reads', async () => {
  const firstObserver = { stage: jest.fn(), checkpoint: jest.fn() };
  const secondObserver = { stage: jest.fn(), checkpoint: jest.fn() };
  let finish!: () => void;
  let progress!: DetailsReadProgress;
  const read = jest.fn(async (observer: DetailsReadProgress) => {
    progress = observer;
    await new Promise<void>(resolve => { finish = resolve; });
    return null;
  });
  const first = shareDetailsRead('edition-a', firstObserver, read);
  expect(shareDetailsRead('edition-a', secondObserver, read)).toBe(first);
  progress.stage('verify');
  progress.checkpoint();
  expect(firstObserver.stage).toHaveBeenCalledWith('verify');
  expect(secondObserver.checkpoint).toHaveBeenCalledTimes(1);
  expect(read).toHaveBeenCalledTimes(1);
  await expect(shareDetailsRead('edition-b', undefined, async () => { throw new Error('invalid'); })).rejects.toThrow('invalid');
  await expect(shareDetailsRead('edition-b', undefined, async () => null)).resolves.toBeNull();
  finish();
  await first;
  expect(shareDetailsRead('edition-a', undefined, async () => null)).not.toBe(first);
});
