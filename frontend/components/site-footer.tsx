export function SiteFooter() {
	return (
		<footer className="border-t bg-muted/40">
			<div className="mx-auto flex max-w-6xl px-4 py-10 text-sm text-muted-foreground">
				<p>© {new Date().getFullYear()} <span className="font-medium text-foreground">Educom</span> • Educom Online Platform</p>
			</div>
		</footer>
	)
}
