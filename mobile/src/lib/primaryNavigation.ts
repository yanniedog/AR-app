import { router, type Href } from 'expo-router';
import { Keyboard } from 'react-native';
import { CommonActions, TabRouter, type NavigationContainerRef, type NavigationState, type ParamListBase, type PartialState, type TabNavigationState } from '@react-navigation/native';

import {
  isPrimaryTabRootPath,
  TAB_BAR_ORDER,
  tabHref,
  type PrimaryTabRouteName,
} from './tabRouting';

// Match the mounted primary navigator's Back behavior (Market = cold-start home).
const primaryTabs = TabRouter({ initialRouteName: 'market', backBehavior: 'initialRoute' });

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
    const tabIndex = state.routes.slice(0, active + 1).map(entry => entry.name).lastIndexOf('(tabs)');
    const retained = state.routes[tabIndex];
    const tabs = retained?.state;
    const destination = tabs?.routes.find(entry => entry.name === route);
    if (navigation && state.stale === false && state.type === 'stack' &&
        tabs?.stale === false && tabs.type === 'tab' && destination?.key) {
      // The product is on the active stack. Return through that stack in one
      // action, even while the retained tab navigator is frozen behind it.
      const focused = primaryTabs.getStateForRouteFocus(tabs as TabNavigationState<ParamListBase>, destination.key);
      const routes = [...state.routes.slice(0, tabIndex), { ...retained, state: focused }];
      navigation.dispatch({ ...CommonActions.reset({ ...state, routes, index: tabIndex }), target: state.key });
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
