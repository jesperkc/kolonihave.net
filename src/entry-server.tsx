// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

export default createHandler(() => (
	<StartServer
		document={({ assets, children, scripts }) => (
			<html lang="da">
				<head>
					<meta charset="utf-8" />
					<meta name="viewport" content="width=device-width, initial-scale=1" />
					<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
					<link rel="icon" type="image/png" href="/favicon.png" />
					<script>
						{`document.documentElement.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches)`}
					</script>
					<script
						defer
						src="https://stats.strangeklitgaard.dk/script.js"
						data-website-id="98af4146-fda5-4336-a1b2-d1cc982b274a"
						data-domains="kolonihave.net,www.kolonihave.net"
					/>
					{assets}
				</head>
				<body class="font-mono bg-white dark:bg-black dark:text-white">
					<div id="app">{children}</div>
					{scripts}

					{/* <img
						loading="lazy"
						aria-hidden
						src="/images/dither_light_3.png"
						alt=""
						width={1}
						height={1}
					/> */}
				</body>
			</html>
		)}
	/>
));
