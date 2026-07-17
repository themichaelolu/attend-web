import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="p-8">
      <EmptyState
        title="Event not found"
        description="This event may have been removed, or the link is incorrect."
        action={
          <Link href="/">
            <Button variant="ghost" size="sm">
              Back to Discover
            </Button>
          </Link>
        }
      />
    </div>
  );
}
