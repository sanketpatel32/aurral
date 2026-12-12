import { isValidElement } from "react";
import { test } from "vite-plus/test";
import assert from "node:assert/strict";

import { resolveDownloadsSubpage } from "../../frontend/src/pages/Settings/sections/DownloadsSection.tsx";
import { PathMappingDetail } from "../../frontend/src/pages/Settings/sections/downloads/PathMappings.tsx";

function mappingSubpage(item: string | null, mappingIndex: number | null | undefined) {
  return resolveDownloadsSubpage({
    item,
    activeClient: undefined,
    availableClients: [],
    managedSlskdAvailable: false,
    mappingIndex,
  });
}

test("the create mapping route opens the empty mapping form", () => {
  const subpage = mappingSubpage("mapping", null);

  if (!isValidElement<{ index: number | null }>(subpage)) {
    assert.fail("create mapping route did not resolve to a form");
  }
  assert.equal(subpage.type, PathMappingDetail);
  assert.equal(subpage.props.index, null);
});

test("the edit mapping route opens the indexed mapping form", () => {
  const subpage = mappingSubpage("mapping-0", 0);

  if (!isValidElement<{ index: number | null }>(subpage)) {
    assert.fail("edit mapping route did not resolve to a form");
  }
  assert.equal(subpage.type, PathMappingDetail);
  assert.equal(subpage.props.index, 0);
});

test("a non-mapping downloads route keeps the list page", () => {
  assert.equal(mappingSubpage(null, undefined), null);
});
