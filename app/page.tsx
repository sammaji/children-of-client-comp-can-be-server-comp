import { CompB } from "@/components/comp_b";
import { CompA } from "@/components/comp_a";

export default function Home() {
    return (
        <main>
            <CompA>
                <CompB />
            </CompA>
        </main>
    );
}
