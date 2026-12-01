<script lang="ts">
  import { Button, Container, Image, InputField, Text } from "../base/index.ts";
  import { AnchoredOverlay } from "../components/index.ts";
  import {
    filterDropdownItems,
    getDropdownAvatarBackground,
    getDropdownInitials,
    getSelectedDropdownItem,
    type DropdownItem,
  } from "../prebuilt/dropdown.ts";

  let {
    id,
    items,
    selectedValue = $bindable<string | undefined>(undefined),
    placeholder = "Select an option",
    searchable = true,
    searchPlaceholder = "Search...",
    disabled = false,
    variant = "",
  }: {
    id: string;
    items: Array<DropdownItem>;
    selectedValue?: string | undefined;
    placeholder?: string;
    searchable?: boolean;
    searchPlaceholder?: string;
    disabled?: boolean;
    variant?: string;
  } = $props();

  let searchQuery = $state("");

  let selectedItem = $derived(getSelectedDropdownItem(items, selectedValue));
  let filteredItems = $derived(filterDropdownItems(items, searchable ? searchQuery : ""));
</script>

<Container id={`fluid-dropdown-${id}`} class={["fluid-dropdown", variant].join(" ")}>
  <AnchoredOverlay id={`${id}-selector-overlay`} position="bottom-start" closeOnClickOutside={true} closeOnEscape={true}>
    {#snippet anchor({ toggle })}
      <Button
        id={`fluid-dropdown-trigger-${id}`}
        type="button"
        onclick={async () => toggle()}
        {disabled}
        class={["fluid-dropdown-trigger", disabled ? "fluid-dropdown-disabled" : ""].join(" ")}
      >
        <Container id={`fluid-dropdown-trigger-content-${id}`} class="fluid-dropdown-trigger-content">
          {#if selectedItem !== undefined}
            <Container
              id={`fluid-dropdown-avatar-trigger-${id}`}
              class={[
                "fluid-dropdown-avatar",
                selectedItem.avatarImage ? "fluid-dropdown-avatar-framed" : getDropdownAvatarBackground(selectedItem.label),
              ].join(" ")}
            >
              {#if selectedItem.avatarImage}
                <Image
                  id={`fluid-dropdown-avatar-image-trigger-${id}`}
                  src={selectedItem.avatarImage}
                  alt={selectedItem.label}
                  class="fluid-dropdown-avatar-image"
                />
              {:else}
                <Text id={`fluid-dropdown-avatar-text-trigger-${id}`} type="span" class="fluid-dropdown-avatar-text"
                  >{getDropdownInitials(selectedItem.label, selectedItem.avatarText)}</Text
                >
              {/if}
            </Container>
            <Text id={`fluid-dropdown-label-${id}`} type="span" class="fluid-dropdown-label">{selectedItem.label}</Text>
          {:else}
            <Container id={`fluid-dropdown-avatar-placeholder-${id}`} class="fluid-dropdown-avatar fluid-dropdown-avatar-empty"></Container>
            <Text id={`fluid-dropdown-placeholder-${id}`} type="span" class="fluid-dropdown-placeholder">{placeholder}</Text>
          {/if}
        </Container>
        <Container id={`fluid-dropdown-arrow-${id}`} class="fluid-dropdown-arrow">
          <span class="fluid-dropdown-chevron" aria-hidden="true"></span>
        </Container>
      </Button>
    {/snippet}

    {#snippet overlay({ close })}
      {#if searchable}
        <InputField id={`fluid-dropdown-search-${id}`} bind:value={searchQuery} placeholder={searchPlaceholder} class="fluid-dropdown-search" />
      {/if}

      <Container id={`fluid-dropdown-list-${id}`} class="fluid-dropdown-list">
        {#each filteredItems as item (item.value)}
          <Button
            id={`fluid-dropdown-option-${item.value}-${id}`}
            type="button"
            onclick={async () => {
              selectedValue = item.value;
              searchQuery = "";
              close();
            }}
            class={["fluid-dropdown-option", selectedValue === item.value ? "fluid-dropdown-option-selected" : ""].join(" ")}
          >
            <Container
              id={`fluid-dropdown-avatar-option-${item.value}-${id}`}
              class={["fluid-dropdown-avatar", item.avatarImage ? "fluid-dropdown-avatar-framed" : getDropdownAvatarBackground(item.label)].join(" ")}
            >
              {#if item.avatarImage}
                <Image
                  id={`fluid-dropdown-avatar-image-option-${item.value}-${id}`}
                  src={item.avatarImage}
                  alt={item.label}
                  class="fluid-dropdown-avatar-image"
                />
              {:else}
                <Text id={`fluid-dropdown-avatar-text-option-${item.value}-${id}`} type="span" class="fluid-dropdown-avatar-text"
                  >{getDropdownInitials(item.label, item.avatarText)}</Text
                >
              {/if}
            </Container>
            <Text id={`fluid-dropdown-option-label-${item.value}-${id}`} type="span" class="fluid-dropdown-option-label">{item.label}</Text>
            {#if selectedValue === item.value}
              <Container id={`fluid-dropdown-check-${item.value}-${id}`} class="fluid-dropdown-check">
                <span class="fluid-dropdown-check-mark" aria-hidden="true"></span>
              </Container>
            {/if}
          </Button>
        {:else}
          <Container id={`fluid-dropdown-empty-${id}`} class="fluid-dropdown-empty">
            <Text id={`fluid-dropdown-empty-text-${id}`} class="fluid-dropdown-empty-text">No results found</Text>
          </Container>
        {/each}
      </Container>
    {/snippet}
  </AnchoredOverlay>
</Container>
