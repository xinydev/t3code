import { mediaReferenceFileName } from "@t3tools/client-runtime/media-reference";
import { useGT } from "gt-react-native";
import { createContext, useState } from "react";
import { Pressable } from "react-native";

import { AppText } from "../../components/ui/AppText";
import {
  FilePreviewModal,
  type FilePreviewSource,
  type FilePreviewItem,
} from "../../components/ui/FilePreviewModal";
import { tryOpenWebLink } from "../../lib/openExternalUrl";
import type { PullRequestMediaLocation } from "./pullRequestMediaSource";

export const PullRequestMediaContext = createContext<PullRequestMediaLocation | null>(null);

export function PullRequestMedia(props: { readonly url: string; readonly caption?: string }) {
  const gt = useGT();
  const name =
    props.caption || mediaReferenceFileName({ kind: "url", url: props.url }) || gt("Attachment");
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => void tryOpenWebLink(props.url, "pull-request")}
    >
      <AppText numberOfLines={1} className="text-accent">
        {name}
      </AppText>
    </Pressable>
  );
}

export function PullRequestImageAttachment(props: {
  readonly caption: string;
  readonly source: FilePreviewItem;
  readonly gallery: readonly FilePreviewItem[];
}) {
  const [preview, setPreview] = useState<FilePreviewSource | null>(null);
  return (
    <>
      <Pressable
        accessibilityRole="link"
        onPress={() => setPreview({ ...props.source, gallery: props.gallery })}
      >
        <AppText numberOfLines={1} className="text-accent">
          {props.caption}
        </AppText>
      </Pressable>
      {preview && <FilePreviewModal source={preview} onRequestClose={() => setPreview(null)} />}
    </>
  );
}
