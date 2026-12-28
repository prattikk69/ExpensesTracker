const formatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });

export default function FormattedAmount({ amount }) {
  return <span className="whitespace-nowrap">Rs. {formatter.format(amount)}</span>;
}
