/**
 * Die vier Kern-Essays. Die Slugs sind stabil, bestehende Links bleiben gültig.
 * `question` ist die Leitfrage des jeweiligen Essays.
 */
export const essays = [
	{
		slug: 'account-not-identity',
		title: 'Ein Account ist keine Identität',
		question: 'Wer handelt eigentlich?',
		lead: 'Ein Account regelt Zugang. Er sagt nicht, wer handelt, in wessen Auftrag und mit welchem Mandat. Sobald Agenten für uns handeln, wird dieser Unterschied entscheidend.',
	},
	{
		slug: 'ownership-as-relative-jurisdiction',
		title: 'Eigentum als abgestufte Zuständigkeit',
		question: 'Was bedeutet Eigentum an einer Identität?',
		lead: 'Wer fragt, wem eine Identität gehört, fragt meist zu grob. Genauer ist die Frage, wer worüber entscheiden darf, in welchen Grenzen und gegenüber wem.',
	},
	{
		slug: 'creation-as-first-access-agreement',
		title: 'Erschaffen heißt vereinbaren',
		question: 'Was folgt daraus, dass jemand eine Identität erschafft?',
		lead: 'Wer eine Identität ins Leben ruft, begründet ihre Herkunft und eine erste Vereinbarung über Zugriff und Verantwortung. Ein Besitzrecht entsteht dadurch nicht.',
	},
	{
		slug: 'identity-as-trajectory',
		title: 'Identität als Verlauf',
		question: 'Kann eine Identität wachsen und dabei wiedererkennbar bleiben?',
		lead: 'Eine Momentaufnahme lässt sich kopieren. Was jemanden über Jahre wiedererkennbar macht, steckt in keiner einzelnen davon. Darum suchen wir Identität im Zusammenhang der Veränderungen.',
	},
] as const;

export type EssaySlug = (typeof essays)[number]['slug'];
