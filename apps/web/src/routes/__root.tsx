import { Button } from "@/components/ui/button";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

const RootLayout = () => (
  <>
    <div className="p-2 flex gap-2 items-center justify-between">
      <div className="flex items-baseline gap-5">
        <h1 className="text-4xl font-thin">Chore Tracker</h1>
        <div className="text-lg">
          <Link to="/" className="[&.active]:font-bold">
            Home
          </Link>
        </div>
      </div>
      <div>
        <Button>Add Task</Button>
      </div>
    </div>
    <hr />
    <Outlet />
    <TanStackRouterDevtools />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
