import { useId, type FC } from "react";
import DetailsList from "components/DetailsList";
import ExplanationTooltip from "components/ExplanationTooltip";
import ReplicatorRunHeader from "pages/cluster/ReplicatorRunHeader";
import type { LxdReplicator } from "types/replicator";
import { isoTimeToString } from "util/helpers";
import { getLastSuccessStartedAt } from "util/replicator";

interface Props {
  replicator: LxdReplicator;
}

const ReplicatorLatestSuccessfulRun: FC<Props> = ({ replicator }) => {
  const headingTextId = useId();
  const completedAt = isoTimeToString(replicator.last_success_at ?? "");

  if (!completedAt) {
    const hasRun = Boolean(isoTimeToString(replicator.last_run_at));
    return (
      <p className="u-align-text--center">
        {hasRun
          ? "No successful run found for this replicator."
          : "No run history found for this replicator."}
      </p>
    );
  }

  const startedAt = isoTimeToString(getLastSuccessStartedAt(replicator) ?? "");
  const recoveryPoint = isoTimeToString(
    replicator.last_success_oldest_snapshot_at ?? "",
  );

  return (
    <section className="replicator-run" aria-labelledby={headingTextId}>
      <ReplicatorRunHeader
        headingText="Latest successful run"
        headingTextId={headingTextId}
        status="Completed"
        startedAt={startedAt}
      />
      <DetailsList
        caption="Latest successful run"
        className="replicator-run-list u-no-margin--bottom"
        details={[
          ...(startedAt
            ? [
                {
                  label: "Started",
                  value: startedAt,
                  className: "u-hide--large",
                },
              ]
            : []),
          { label: "Completed", value: completedAt },
          {
            id: "recovery-point",
            label: (
              <ExplanationTooltip explanation="Your recovery point is the oldest snapshot in your last successful replication.">
                Recovery point
              </ExplanationTooltip>
            ),
            value: recoveryPoint || "-",
          },
        ]}
      />
    </section>
  );
};

export default ReplicatorLatestSuccessfulRun;
