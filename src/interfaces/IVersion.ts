/**
 * Interface representing version information
 */
export interface IVersion {
  /**
   * Version number (e.g., "1.0.0")
   */
  version: string;

  /**
   * Description of the version
   */
  description: string;

  /**
   * List of authors
   */
  authors: string[];

  /**
   * Release date
   */
  date: string;
}

