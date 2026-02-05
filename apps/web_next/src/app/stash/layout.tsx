import { ChatLayout } from "@/components/ChatLayout";

export default function StashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ChatLayout>{children}</ChatLayout>;
}
