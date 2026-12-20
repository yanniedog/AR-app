import fs from 'fs';
import path from 'path';
import { sanitizeNativeIntentPath } from '../app/+native-intent';

const { isShotRoute } = require('../tools/app-explorer/shot-route.cjs') as { isShotRoute: (route: string) => boolean };

const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'app-explorer', 'shots.json'), 'utf8')) as {
  name: string; open: string; scroll?: number; why: string; seedSavedPair?: true; taps?: string[];
  tapContains?: string; visibleAction?: string; visibleText?: string; visibleContains?: string;
}[];

const historyRouteFiles = new Map([['bank', 'bank/[provider]'], ['product', 'product/[key]']]);

describe('app explorer shots manifest', () => {
  it('holds at most 20 uniquely named shots', () => {
    expect(manifest.length).toBeGreaterThan(0);
    expect(manifest.length).toBeLessThanOrEqual(20);
    expect(new Set(manifest.map(s => s.name)).size).toBe(manifest.length);
  });

  it('opens routes that exist and says why each shot is taken', () => {
    const appDir = path.join(__dirname, '..', 'app');
    for (const shot of manifest) {
      expect(shot.name).toMatch(/^[a-z0-9-]{1,40}$/);
      expect({ route: shot.open, safe: isShotRoute(shot.open) }).toEqual({ route: shot.open, safe: true });
      if (shot.scroll !== undefined) expect(Number.isInteger(shot.scroll) && shot.scroll >= 0 && shot.scroll <= 10).toBe(true);
      // The driver opens routes as deep links, which the native intent filter only allows for public routes.
      expect(sanitizeNativeIntentPath(`arrates://${shot.open.slice(1)}`)).toBe(shot.open);
      expect(shot.why.trim().length).toBeGreaterThan(0);
      const route = shot.open.split('?')[0].replace(/^\//, '');
      const segments = route.split('/');
      const historyFile = segments.length === 2 ? historyRouteFiles.get(segments[0]) : undefined;
      const exists = ['.tsx', '.ts', '.jsx', '.js', '/index.tsx'].some(ext => fs.existsSync(path.join(appDir, (historyFile ?? route) + ext)))
        || fs.readdirSync(path.join(appDir, '(tabs)')).some(f => f.replace(/\.tsx$/, '') === route);
      expect({ route: shot.open, exists }).toEqual({ route: shot.open, exists: true });
    }
  });

  it('ends on the unlisted Savings filter so the open sheet cannot cover another shot', () => {
    expect(manifest[manifest.length - 1]).toMatchObject({
      name: 'unlisted-savings-filter',
      open: '/browse?section=Savings',
      taps: ['Temporary filters', 'No listed rate'],
      visibleAction: 'No listed rate',
    });
  });

  it('seeds comparable exact saves before capturing Saved selection mode', () => {
    const saved = manifest.find(shot => shot.open === '/watchlist');
    expect(saved).toMatchObject({ seedSavedPair: true, taps: ['Compare'], visibleAction: 'Done' });
    expect(manifest.filter(shot => shot.seedSavedPair)).toHaveLength(1);
  });

  it('captures first-save Enable alerts after tapping a Rates Save control', () => {
    const saveAlert = manifest.find(shot => shot.name === 'save-alert');
    expect(saveAlert).toMatchObject({
      open: '/browse',
      tapContains: 'Save,',
      visibleText: 'Enable alerts',
    });
    expect(manifest.indexOf(saveAlert!)).toBeLessThan(manifest.findIndex(shot => shot.seedSavedPair));
    expect(saveAlert?.why).toMatch(/48 dp/i);
    expect(manifest.some(shot => shot.name === 'bank-rates')).toBe(false);
  });

  it('requires the exact Income Plus movement on the fresh-install detail shot', () => {
    const incomePlus = manifest.find(shot => shot.name === 'product-history');
    expect(incomePlus).toMatchObject({
      open: expect.stringContaining('Income%20Plus?ri=10'),
      scroll: 0,
      visibleContains: '5.30% → 5.50%',
    });
  });
});
