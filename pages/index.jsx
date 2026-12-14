import { values } from "../imports.generated.js";

export function getStaticProps() {
  return { props: { count: values.reduce((sum, value) => sum + value, 0) } };
}

export default function Home({ count }) {
  return <p>{count}</p>;
}
