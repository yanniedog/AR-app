import { router, type Href } from 'expo-router';
import { Keyboard } from 'react-native';
import { CommonActions, type NavigationContainerRef, type NavigationState, type ParamListBase, type PartialState } from '@react-navigation/native';

import {
  isPrimaryTabRootPath,
  TAB_BAR_ORDER,
  tabHref,
  type PrimaryTabRouteName,
} from './tabRouting';

/** Keep the mounted primary navigator and its tab history when leaving detail. */
export function navigateToPrimaryTab(
  route: PrimaryTabRouteName,
  currentPathname: string,
  navigation?: Pick<NavigationContainerRef<ParamListBase>, 'getRootState' | 'dispatch'> | null,
): void {
  Keyboard.dismiss();
  const href = tabHref(route);
  if (TAB_BAR_ORDER.some((root) => isPrimaryTabRootPath(currentPathname, root))) {
    router.navigate(href);
    return;
  }
  let state: NavigationState | PartialState<NavigationState> | undefined = navigation?.getRootState();
  while (state) {
    const active: number = state.index ?? 0;
    const tabs = state.routes.slice(0, active + 1).reverse().find(entry => entry.name === '(tabs)')?.state;
    if (navigation && tabs?.stale === false && tabs.type === 'tab' && tabs.routes.some(entry => entry.name === route)) {
      // NAVIGATE selects the child, then focuses its existing route in each
      // parent stack in the same dispatch. POP_TO would first focus the
      // previously selected tab before delivering the requested child screen.
      navigation.dispatch({ ...CommonActions.navigate({ name: route, merge: true }), target: tabs.key });
      return;
    }
    state = state.routes[active]?.state;
  }
  router.dismissTo(href);
}

/** Shared root handling for the complete menu and breadcrumb ancestor links. */
export function navigateToAppDestination(href: Href, currentPathname: string): void {
  const path = typeof href === 'string' ? href : href.pathname;
  const root = TAB_BAR_ORDER.find((route) => isPrimaryTabRootPath(path, route));
  if (root && typeof href !== 'string' && href.params) {
    if (TAB_BAR_ORDER.some(route => isPrimaryTabRootPath(currentPathname, route))) router.navigate(href);
    else router.dismissTo(href);
  } else if (root) navigateToPrimaryTab(root, currentPathname);
  else router.navigate(href);
}
