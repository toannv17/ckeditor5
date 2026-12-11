/**
 * @license Copyright (c) 2003-2024, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

/**
 * @module nextfinder/nextfinder
 */

import { Plugin } from 'ckeditor5/src/core.js';

import NextFinderUI from './nextfinderui.js';
import NextFinderEditing from './nextfinderediting.js';

/**
 * The NextFinder feature, a bridge between the CKEditor 5 WYSIWYG editor and the
 * [NextFinder](https://ckeditor.com/nextfinder) file manager and uploader.
 *
 * This is a "glue" plugin which enables:
 *
 * * {@link module:nextfinder/nextfinderediting~NextFinderEditing},
 * * {@link module:nextfinder/nextfinderui~NextFinderUI},
 * * {@link module:adapter-nextfinder/uploadadapter~NextFinderUploadAdapter}.
 *
 * See the {@glink features/file-management/nextfinder "NextFinder integration" guide} to learn how to configure
 * and use this feature.
 *
 * Check out the {@glink features/images/image-upload/image-upload comprehensive "Image upload" guide} to learn about
 * other ways to upload images into CKEditor 5.
 */
export default class NextFinder extends Plugin {
	/**
	 * @inheritDoc
	 */
	public static get pluginName() {
		return 'NextFinder' as const;
	}

	/**
	 * @inheritDoc
	 */
	public static override get isOfficialPlugin(): true {
		return true;
	}

	/**
	 * @inheritDoc
	 */
	public static get requires() {
		return [ 'Link', 'NextFinderUploadAdapter', NextFinderEditing, NextFinderUI ] as const;
	}
}
