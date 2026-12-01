<script lang="ts">
  import { Container, Text } from "#src/lib//base/index.ts";
  import { CodeEditor, Dropdown } from "#src/lib/prebuilt/index.ts";

  import { codeEditorContents } from "./codeEditorContents.ts";
  import { codeEditorSvelteTokenizer } from "./codeEditorSvelteTokenizer.ts";
  import { codeEditorDifferenceThemeMapping, codeEditorTokenThemeMapping } from "./codeEditorThemes.ts";

  const sampleItems = [
    { avatarText: "EA", label: "Emre Ayaz", value: "emre" },
    { avatarText: "AJ", label: "Alice Johnson", value: "alice" },
    { avatarText: "BS", label: "Bob Smith", value: "bob" },
    { avatarText: "CB", label: "Charlie Brown", value: "charlie" },
    { avatarText: "DP", label: "Diana Prince", value: "diana" },
    { avatarText: "EH", label: "Ethan Hunt", value: "ethan" },
  ];

  const imageItems = [
    { avatarImage: "https://picsum.photos/id/1011/100/100", label: "Emre Ayaz", value: "emre" },
    { avatarImage: "https://picsum.photos/id/1027/100/100", label: "Sarah Connor", value: "sarah" },
    { avatarImage: "https://picsum.photos/id/1005/100/100", label: "John Doe", value: "john" },
  ];

  let selectedUser = $state<string | undefined>("emre");
  let selectedWithImages = $state<string | undefined>(undefined);
</script>

<Container id="dropdown-samples-container" class="flex flex-col gap-8">
  <!-- 1. Basic with Avatar Text -->
  <Container id="dropdown-basic-section" class="flex flex-col gap-2">
    <Text id="dropdown-basic-heading" type="h3" class="text-xl font-bold">1. Basic Dropdown</Text>
    <Text id="dropdown-basic-description" class="text-neutral-500">
      Dropdown with search, circle avatar (initials), name, and double arrow on trigger. Filters by label and value.
    </Text>
    <Container id="dropdown-basic-preview" class="rounded-xl border p-6 dark:border-neutral-800">
      <Container id="dropdown-basic-wrapper" class="max-w-sm">
        <Dropdown
          id="dropdown-basic-demo"
          items={sampleItems}
          bind:selectedValue={selectedUser}
          placeholder="Select a user"
          searchPlaceholder="Search users..."
        />
        <Text id="dropdown-basic-status" class="mt-3 text-sm text-neutral-500">
          Selected: {selectedUser ?? "none"}
        </Text>
      </Container>
    </Container>
    <CodeEditor
      tokenizer={codeEditorSvelteTokenizer}
      tokenThemeMapping={codeEditorTokenThemeMapping}
      differenceThemeMapping={codeEditorDifferenceThemeMapping}
      id="dropdown-basic-code"
      codeContent={{ sourceCode: codeEditorContents.dropdownBasic }}
      language="svelte"
    />
  </Container>

  <!-- 2. With Avatar Images -->
  <Container id="dropdown-images-section" class="flex flex-col gap-2">
    <Text id="dropdown-images-heading" type="h3" class="text-xl font-bold">2. With Avatar Images</Text>
    <Text id="dropdown-images-description" class="text-neutral-500"
      >Uses avatarImage URL for circle avatar instead of initials. Falls back to initials if no image.</Text
    >
    <Container id="dropdown-images-preview" class="rounded-xl border p-6 dark:border-neutral-800">
      <Container id="dropdown-images-wrapper" class="max-w-sm">
        <Dropdown
          id="dropdown-images-demo"
          items={imageItems}
          bind:selectedValue={selectedWithImages}
          placeholder="Choose a person"
          searchPlaceholder="Search people..."
        />
        <Text id="dropdown-images-status" class="mt-3 text-sm text-neutral-500">
          Selected: {selectedWithImages ?? "none"}
        </Text>
      </Container>
    </Container>
    <CodeEditor
      tokenizer={codeEditorSvelteTokenizer}
      tokenThemeMapping={codeEditorTokenThemeMapping}
      differenceThemeMapping={codeEditorDifferenceThemeMapping}
      id="dropdown-images-code"
      codeContent={{ sourceCode: codeEditorContents.dropdownImages }}
      language="svelte"
    />
  </Container>
</Container>
