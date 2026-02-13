export async function getServerSideProps() {
  return {
    redirect: { destination: "/giris", permanent: false }
  };
}

export default function Cikis() { return null; }
