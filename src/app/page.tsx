import { ModeToggle } from "@/components/ui/mode-toggle";

export default function Home() {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white h-screen flex items-center justify-center">
   <ModeToggle />
   <h1 className="ml-4">Hello Dark Mode</h1>
</div>
  );
}
