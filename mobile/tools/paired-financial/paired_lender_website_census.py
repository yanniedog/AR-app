"""Bind priced/unpriced, ranked and candidate-code website evidence to one measured APK."""
from pathlib import Path
from paired_savings_census import check_seed, read, sha

BEHAVIOR = 'lender-website-availability'


def join_website_evidence(root, edition, candidate, scope, proofs):
    from paired_financial_measure import write, canonical, digest
    from paired_financial_website_replay import ROLES, reconcile
    context = dict(sourceSha=candidate['sourceSha'],apkSha256=candidate['apkSha256'],
                   scopeSha256=scope['scopeSha256'],edition=edition)
    directories = {role:root / 'savings-census' / role for role in ROLES}
    for directory in directories.values():
        if read(directory / 'identity.json') != context:
            raise ValueError('Incorrect protected website census identity')
        check_seed(directory / 'seed',edition)
    summary = reconcile(root/'sources',directories,candidate['apkSha256'],candidate['sourceSha'])
    if summary['edition'] != edition or set(summary['roles']) != set(ROLES):
        raise ValueError('Incomplete protected website census')
    actual = read(root / 'website-actual.json')
    from paired_lender_website_population import expected_population, population
    expected = read(Path(__file__).with_name('paired_lender_website_expected.json'))
    expected['population'] = expected_population(population(root/'sources'))
    if actual != expected:
        raise ValueError('Website detail, search alert or export behavior differs')
    ranked_dir = root / 'candidate' / 'website-ranked'
    from paired_financial_website_sources import qualified_destinations
    from paired_lender_website_ranked import frozen_core, replay_ranked
    ranked = replay_ranked(ranked_dir,frozen_core(root/'sources'),qualified_destinations(root/'sources'))
    archive_hashes = {str(p.relative_to(ranked_dir).as_posix()):sha(p)
                      for p in sorted(ranked_dir.iterdir()) if p.is_file()}
    folder = root/'candidate'/'behaviors'/BEHAVIOR
    folder.mkdir(parents=True,exist_ok=True)
    write(folder/'website-comparison.json',summary)
    write(folder/'ranked.json',ranked)
    write(folder/'ranked-native-files.json',archive_hashes)
    write(folder/'candidate-observations.json',actual)
    files = {p.name:sha(p) for p in sorted(folder.iterdir()) if p.is_file() and p.name!='proof-files.json'}
    write(folder/'proof-files.json',files)
    return [*proofs,dict(id=BEHAVIOR,status='passed',evidenceSha256=digest(canonical(files)))]
