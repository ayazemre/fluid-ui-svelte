export type DropdownItem = {
  avatarImage?: string;
  avatarText?: string;
  label: string;
  value: string;
};

export function getDropdownInitials(label: string, avatarText?: string): string {
  if (avatarText !== undefined && avatarText.trim() !== "") {
    return avatarText.trim().slice(0, 2).toUpperCase();
  }
  const words = label
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  if (words.length === 0) {
    return "?";
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function getSelectedDropdownItem(items: Array<DropdownItem>, selectedValue: string | undefined): DropdownItem | undefined {
  if (selectedValue === undefined || selectedValue === "") {
    return undefined;
  }
  return items.find((item) => item.value === selectedValue);
}

export function filterDropdownItems(items: Array<DropdownItem>, searchQuery: string): Array<DropdownItem> {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (normalizedQuery === "") {
    return items;
  }
  return items.filter((item) => {
    return (
      item.label.toLowerCase().includes(normalizedQuery) ||
      item.value.toLowerCase().includes(normalizedQuery) ||
      (item.avatarText !== undefined && item.avatarText.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function getDropdownAvatarBackground(label: string): string {
  let hash = 0;
  for (let index = 0; index < label.length; index++) {
    hash = label.charCodeAt(index) + ((hash << 5) - hash);
  }
  const colors = [
    "fluid-dropdown-avatar-color-0",
    "fluid-dropdown-avatar-color-1",
    "fluid-dropdown-avatar-color-2",
    "fluid-dropdown-avatar-color-3",
    "fluid-dropdown-avatar-color-4",
    "fluid-dropdown-avatar-color-5",
    "fluid-dropdown-avatar-color-6",
    "fluid-dropdown-avatar-color-7",
  ];
  const colorIndex = Math.abs(hash) % colors.length;
  return colors[colorIndex];
}
