/**
 * Base class for custom application errors
 */
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error for media download failures
 */
class MediaDownloadError extends AppError {
  constructor(message = 'Failed to download media from WhatsApp') {
    super(message, 500);
    this.name = 'MediaDownloadError';
  }
}

/**
 * Error for Google Drive operations
 */
class GDriveUploadError extends AppError {
  constructor(message = 'Failed to upload file to Google Drive') {
    super(message, 500);
    this.name = 'GDriveUploadError';
  }
}

/**
 * Error for Google Drive folder creation
 */
class GDriveFolderError extends AppError {
  constructor(message = 'Failed to create folder in Google Drive') {
    super(message, 500);
    this.name = 'GDriveFolderError';
  }
}

/**
 * Error for state management operations
 */
class StateError extends AppError {
  constructor(message = 'State management error') {
    super(message, 500);
    this.name = 'StateError';
  }
}

/**
 * Error for Evolution API operations
 */
class EvolutionAPIError extends AppError {
  constructor(message = 'Evolution API error') {
    super(message, 500);
    this.name = 'EvolutionAPIError';
  }
}

/**
 * Error for webhook validation
 */
class WebhookValidationError extends AppError {
  constructor(message = 'Invalid webhook payload') {
    super(message, 400);
    this.name = 'WebhookValidationError';
  }
}

/**
 * Error for folder context not found
 */
class FolderContextNotFoundError extends AppError {
  constructor(message = 'Folder context not found for this number') {
    super(message, 404);
    this.name = 'FolderContextNotFoundError';
  }
}

module.exports = {
  AppError,
  MediaDownloadError,
  GDriveUploadError,
  GDriveFolderError,
  StateError,
  EvolutionAPIError,
  WebhookValidationError,
  FolderContextNotFoundError
};
