/**
 * @license Copyright (c) 2003-2024, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

/**
 * @module nextfinder/nextfinderconfig
 */

/**
 * The configuration of the {@link module:nextfinder/nextfinder~NextFinder NextFinder feature}
 * and its {@link module:adapter-nextfinder/uploadadapter~NextFinderUploadAdapter upload adapter}.
 *
 * ```
 * ClassicEditor
 * 	.create( editorElement, {
 * 		nextfinder: {
 * 			options: {
 * 				resourceType: 'Images'
 * 			}
 * 		}
 * 	} )
 * 	.then( ... )
 * 	.catch( ... );
 * ```
 *
 * See {@link module:core/editor/editorconfig~EditorConfig all editor options}.
 */
export interface NextFinderConfig {

	/**
	 * The configuration options passed to the NextFinder file manager instance.
	 *
	 * Check the file manager [documentation](https://ckeditor.com/docs/nextfinder/nextfinder3/#!/api/NextFinder.Config-cfg-language)
	 * for the complete list of options.
	 */
	options?: NextFinderOptions;

	openFinder?: ( options?: NextFinderOptions ) => void;

	uploadUrl?: string;
}

export interface NextFinderOptions extends Record<string, unknown> {
	chooseFiles?: boolean;
	onInit?: ( finder: any ) => void;
}
