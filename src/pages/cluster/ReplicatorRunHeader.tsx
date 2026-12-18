import { Chip } from "@canonical/react-components";
import type { ComponentProps, FC } from "react";
import type { LxdReplicatorStatus } from "types/replicator";

interface Props {
  headingText: string;
  headingTextId?: string;
  status: LxdReplicatorStatus;
  startedAt?: string;
}

const STATUS_APPEARANCES: Record<
  LxdReplicatorStatus,
  ComponentProps<typeof Chip>["appearance"]
> = {
  Completed: "positive",
  Failed: "negative",
  Running: "caution",
  Pending: "positive",
};

const ReplicatorRunHeader: FC<Props> = ({
  headingText,
  headingTextId,
  status,
  startedAt,
}) => {
  return (
    <div className="replicator-run-heading">
      <h3
        id={headingTextId}
        className="replicator-run-heading-text u-no-margin--bottom"
      >
        {headingText}
      </h3>
      <Chip
        value={status}
        appearance={STATUS_APPEARANCES[status]}
        isDense
        isReadOnly
        className="u-no-margin--bottom"
      />
      {startedAt && (
        <span className="replicator-run-started u-text--muted u-hide--small u-hide--medium">
          Started {startedAt}
        </span>
      )}
    </div>
  );
};

export default ReplicatorRunHeader;
