/**
 * @license Copyright (c) 2003-2024, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

import type {
	NextFinder,
	NextFinderCommand,
	NextFinderConfig,
	NextFinderEditing
} from './index.js';

declare module '@ckeditor/ckeditor5-core' {
	interface EditorConfig {

		/**
		 * The configuration of the {@link module:nextfinder/nextfinder~NextFinder NextFinder feature}.
		 *
		 * Read more in {@link module:nextfinder/nextfinderconfig~NextFinderConfig}.
		 */
		nextfinder?: NextFinderConfig;
	}

	interface PluginsMap {
		[NextFinder.pluginName]: NextFinder;
		[NextFinderEditing.pluginName]: NextFinderEditing;
	}

	interface CommandsMap {
		nextfinder: NextFinderCommand;
	}
}
