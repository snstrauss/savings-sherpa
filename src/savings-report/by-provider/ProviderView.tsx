import { ReportedBalance } from "../ReportedBalance";
import { formatCount, formatShare } from "../savingsReport";
import { getProviderGroups, type ProviderGroup } from "./providerGroups";
import "./provider.css";

type ProviderViewProps = {
  scenarioId: string;
  total: number | null;
};

export function ProviderView({ scenarioId, total }: ProviderViewProps) {
  const groups = getProviderGroups(scenarioId, total);

  return (
    <ul className="provider-grid" role="list" aria-label="יתרות לפי גוף מנהל">
      {groups.map((group) => <ProviderCard key={group.id} group={group} />)}
    </ul>
  );
}

function ProviderCard({ group }: { group: ProviderGroup }) {
  return (
    <li>
      <details className="provider-card" name="provider-products">
        <summary className="provider-card-summary">
          <span className="provider-card-identity">
            <strong>{group.title}</strong>
            <span> · {formatCount(group.products.length, "חשבון", "חשבונות")}</span>
          </span>
          <ReportedBalance balance={group.balance} inline />
          {group.share !== null && <ProviderShare share={group.share} />}
          <span className="provider-card-mark" aria-hidden="true" />
        </summary>
        <ProviderProducts products={group.products} />
      </details>
    </li>
  );
}

function ProviderShare({ share }: { share: number }) {
  return (
    <span className="provider-share" role="img" aria-label={`${formatShare(share)} מהיתרות הידועות בדוח`}>
      <span style={{ inlineSize: `${share * 100}%` }} />
    </span>
  );
}

function ProviderProducts({ products }: { products: ProviderGroup["products"] }) {
  return (
    <ul className="provider-products" role="list">
      {products.map(({ id, title, balance }) => (
        <li key={id}>
          <span>{title}</span>
          <ReportedBalance balance={balance} inline />
        </li>
      ))}
    </ul>
  );
}
