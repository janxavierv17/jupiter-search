import { Collapsible } from "./components/Collapsible/Collapsible";
import { Search } from "./components/Search/Search";
import { HomeLayout } from "./layout/Home/Home.layout";

function App() {
	return (
		<HomeLayout>
			<Search />
			<Collapsible />
		</HomeLayout>
	);
}

export default App;
