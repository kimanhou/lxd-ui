import type { FC, ReactNode } from "react";
import classnames from "classnames";

export type Detail = (
  | { label: string; id?: string }
  | { label: Exclude<ReactNode, string>; id: string }
) & { value: ReactNode; className?: string };

interface Props {
  details: Detail[];
  caption: string;
  className?: string;
}

const DetailsList: FC<Props> = ({ details, caption, className }) => {
  return (
    <dl className={classnames("details-list", className)} aria-label={caption}>
      {details.map(({ id, label, value, className }) => (
        <div
          key={typeof label === "string" ? (id ?? label) : id}
          className={classnames("details-list-row", className)}
        >
          <dt className="label u-no-padding u-no-margin">{label}</dt>
          <dd className="u-no-padding u-no-margin">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default DetailsList;
