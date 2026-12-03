import { useEffect, useState } from 'react';

export default function CounterEffect() {
	const [count, setCount] = useState(0);

	useEffect(() => {
		document.title = `Count: ${count}`;
	}, [count]);

	return (
		<section>
			<h2>Counter</h2>
			<h1>Count: {count}</h1>
			<button type="button" onClick={() => setCount((value) => value - 1)}>
				Decrease
			</button>{' '}
			<button type="button" onClick={() => setCount((value) => value + 1)}>
				Increase
			</button>{' '}
			<button type="button" onClick={() => setCount(0)}>
				Reset
			</button>
		</section>
	);
}
