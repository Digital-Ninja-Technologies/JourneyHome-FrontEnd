import type { AdminPackage } from "@journeyhome/schemas";
import { Button } from "@journeyhome/ui/components/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { AsyncBoundary } from "@/components/async-boundary";
import { SectionCard } from "@/components/section-card";
import { useSuspensePackages } from "../query-options";
import { PackageCard, PackageCardSkeleton } from "./package-card";
import { PackageFormDialog } from "./package-form-dialog";

export function PackagesSection() {
  const [editing, setEditing] = useState<AdminPackage | null>(null);
  const [open, setOpen] = useState(false);

  const openFor = (pkg: AdminPackage | null) => {
    setEditing(pkg);
    setOpen(true);
  };

  return (
    <SectionCard
      title="Plan packages & pricing"
      description="Price changes apply to new plans only — existing plans keep the price they started with."
      action={
        <Button size="sm" variant="accent" onClick={() => openFor(null)}>
          <Plus />
          New package
        </Button>
      }
    >
      <AsyncBoundary
        errorTitle="Couldn't load packages"
        loadingFallback={
          <div className="grid gap-4 sm:grid-cols-2">
            <PackageCardSkeleton />
            <PackageCardSkeleton />
          </div>
        }
      >
        <PackageList onEdit={openFor} />
      </AsyncBoundary>

      <PackageFormDialog open={open} onOpenChange={setOpen} pkg={editing} />
    </SectionCard>
  );
}

function PackageList({ onEdit }: { onEdit: (pkg: AdminPackage) => void }) {
  const { data } = useSuspensePackages();
  if (data.items.length === 0)
    return <p className="text-sm text-muted-foreground">No packages yet.</p>;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {data.items.map((p) => (
        <PackageCard key={p._id} pkg={p} onEdit={() => onEdit(p)} />
      ))}
    </div>
  );
}
