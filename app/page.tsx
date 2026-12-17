import { signOut } from "@/auth";

export default function Home() {
    return (
        <form
            className="mt-20"
            action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
            }}
        >
            <button type="submit" className="cursor-pointer outline p-3">
                Logout
            </button>
        </form>
    );
}
