export default async () => {
	const r = await fetch('https://123rf.com');
	return new Response(await r.text(), {
		status: r.status,
		headers: { 'content-type': 'text/plain; charset=utf-8' }
	});
};

export const config = { path: '/api/fetch' };
