import Header from "@/app/_components/header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mt-14">{children}</div>
    </>
  );
}
