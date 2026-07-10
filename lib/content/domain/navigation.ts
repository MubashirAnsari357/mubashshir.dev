export interface NavigationItem {
  label: string
  href: string
  external: boolean
}

export interface Navigation {
  main: NavigationItem[]
  footer: NavigationItem[]
}
