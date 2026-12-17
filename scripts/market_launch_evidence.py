"""Verify Market startup from its retained native hierarchy and driver step."""

RATES_FROM_MARKET = 'open Rates from Market'
# The Market UI labels its History and Outlook controls Bank rates and Trends.
MARKET_ACTIONS = frozenset({'Bank response', 'Bank rates', 'Bank behaviour', 'Trends'})


def market_launch_observation(capture, step):
    receipt = dict(step=step.get('name', 'open app'), capture=step.get('slug'), expectedHeader='Market',
                   observedHeaders=[], missingActions=[], errors=[])
    errors = receipt['errors']
    if capture is None:
        errors.append('Market launch hierarchy missing')
        return receipt

    width, height = capture['size']
    keyboard = step.get('keyboardBounds')
    nodes = []
    for node in capture['nodes']:
        left, top, right, bottom = node['bounds']
        if (node['pkg'] == 'com.eyex.australianrates' and node['enabled']
                and max(0, left) < min(width, right) and max(0, top) < min(height, bottom)
                and not (keyboard and keyboard[0] <= left and right <= keyboard[2]
                         and keyboard[1] <= top and bottom <= keyboard[3])):
            nodes.append(node)
    receipt['observedHeaders'] = sorted({
        node['text'] for node in nodes if node['cls'] == 'View' and not node['clickable']
        and node['text'] in ('Rates', 'Saved', 'Market')
    })
    if receipt['observedHeaders'] != ['Market']:
        errors.append('Market launch destination differs or is absent')
    actions = {node['desc'] for node in nodes if node['cls'] == 'Button' and node['clickable']}
    receipt['missingActions'] = sorted(MARKET_ACTIONS - actions)
    if receipt['missingActions']:
        errors.append('Market launch actions missing')
    if step.get('alive') is not True or step.get('anr'):
        errors.append('Market launch process did not stay responsive')
    if step.get('deadEnd') or step.get('settleTimedOut'):
        errors.append('Market launch did not settle at a usable destination')
    if step.get('error'):
        errors.append(step['error'])
    return receipt


def verified_market_launch(evidence, steps, read_capture):
    """Require a matching native receipt whenever the recorded journey starts at Market."""
    session = [step for step in steps if step.get('session')]
    rates = [step for step in session if step.get('name') == RATES_FROM_MARKET]
    if not rates:
        return 'marketLaunch' not in evidence
    launches = [step for step in session if step.get('name') == 'open app']
    if len(rates) != 1 or len(launches) != 1:
        return False
    priced = [check for check in evidence.get('checkpoints', [])
              if (check.get('step'), check.get('capture'), check.get('section'))
              == (RATES_FROM_MARKET, rates[0].get('slug'), 'Mortgage')]
    if len(priced) != 1 or priced[0].get('errors') != [] or not priced[0].get('rows'):
        return False
    launch = launches[0]
    slug = launch.get('slug')
    if not slug or not all(c.isascii() and (c.isalnum() or c in '_-') for c in slug):
        return False
    try:
        measured = market_launch_observation(read_capture(slug), launch)
    except (KeyError, TypeError, ValueError, FileNotFoundError):
        return False
    return not measured['errors'] and evidence.get('marketLaunch') == measured
