import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "How VERITAS Works | Deepfake Detection Technology",
  description: "Learn how VERITAS uses advanced AI and digital forensics to detect deepfakes and AI-generated images with industry-leading accuracy.",
}

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
