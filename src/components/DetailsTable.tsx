import { MainTable } from "@canonical/react-components";
import DetailsList, { type Detail } from "components/DetailsList";
import type { FC } from "react";

interface Props {
  details: Detail[];
  caption: string;
}

const DetailsTable: FC<Props> = ({ details, caption }) => {
  return (
    <>
      <DetailsList
        details={details}
        caption={caption}
        className="u-hide--large"
      />
      <MainTable
        className="details-table u-hide--small u-hide--medium"
        hiddenCaption={caption}
        headers={details.map(({ label }) => ({ content: label, scope: "col" }))}
        rows={[{ columns: details.map(({ value }) => ({ content: value })) }]}
      />
    </>
  );
};

export default DetailsTable;
