import { storage } from './firebase'
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  UploadTaskSnapshot,
} from 'firebase/storage'

export interface UploadProgress {
  progress: number
  status: 'pending' | 'uploading' | 'success' | 'error'
  error?: string
  downloadURL?: string
}

interface UploadOptions {
  onProgress?: (progress: UploadProgress) => void
}

/**
 * Upload a file to Firebase Storage
 * @param file - File to upload
 * @param path - Storage path (e.g., 'documents/userId/fileName')
 * @param options - Upload options with progress callback
 * @returns Download URL
 */
export async function uploadFile(
  file: File,
  path: string,
  options?: UploadOptions
): Promise<string> {
  return new Promise((resolve, reject) => {
    const fileRef = ref(storage, path)
    const uploadTask = uploadBytesResumable(fileRef, file)

    // Listen for state changes, errors, and completion
    uploadTask.on(
      'state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        options?.onProgress?.({
          progress,
          status: 'uploading',
        })
      },
      (error) => {
        console.error('Upload error:', error)
        options?.onProgress?.({
          progress: 0,
          status: 'error',
          error: error.message,
        })
        reject(error)
      },
      async () => {
        // Upload completed successfully
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
          options?.onProgress?.({
            progress: 100,
            status: 'success',
            downloadURL,
          })
          resolve(downloadURL)
        } catch (error) {
          console.error('Error getting download URL:', error)
          reject(error)
        }
      }
    )
  })
}

/**
 * Upload multiple files in sequence
 * @param files - Array of files to upload
 * @param basePath - Base storage path
 * @param options - Upload options
 * @returns Array of download URLs
 */
export async function uploadMultipleFiles(
  files: File[],
  basePath: string,
  options?: UploadOptions
): Promise<string[]> {
  const urls: string[] = []

  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    const filePath = `${basePath}/${Date.now()}_${file.name}`

    const progressCallback = options?.onProgress
      ? (progress: UploadProgress) => {
          // Calculate overall progress
          const overallProgress = ((i + progress.progress / 100) / files.length) * 100
          progressCallback({
            ...progress,
            progress: overallProgress,
          })
        }
      : undefined

    const url = await uploadFile(file, filePath, {
      ...options,
      onProgress: progressCallback,
    })
    urls.push(url)
  }

  return urls
}

/**
 * Delete a file from Firebase Storage
 * @param path - Storage path
 */
export async function deleteFile(path: string): Promise<void> {
  try {
    const fileRef = ref(storage, path)
    await deleteObject(fileRef)
  } catch (error) {
    console.error('Error deleting file:', error)
    throw error
  }
}

/**
 * Get file size in MB
 * @param file - File object
 * @returns Size in MB
 */
export function getFileSizeInMB(file: File): number {
  return file.size / (1024 * 1024)
}

/**
 * Validate file upload
 * @param file - File to validate
 * @param maxSizeMB - Maximum file size in MB
 * @param allowedTypes - Allowed MIME types
 * @returns Error message if invalid, null if valid
 */
export function validateFileUpload(
  file: File,
  maxSizeMB: number = 10,
  allowedTypes: string[] = ['application/pdf', 'image/jpeg', 'image/png']
): string | null {
  if (getFileSizeInMB(file) > maxSizeMB) {
    return `File size must be less than ${maxSizeMB}MB`
  }

  if (!allowedTypes.includes(file.type)) {
    return `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`
  }

  return null
}

/**
 * Generate storage path for documents
 * @param userId - User ID
 * @param applicationId - Application ID
 * @param documentType - Type of document
 * @returns Storage path
 */
export function generateDocumentPath(userId: string, applicationId: string, documentType: string): string {
  return `documents/${userId}/${applicationId}/${documentType}/${Date.now()}`
}

/**
 * Generate storage path for profile images
 * @param userId - User ID
 * @returns Storage path
 */
export function generateProfileImagePath(userId: string): string {
  return `profiles/${userId}/profile-image-${Date.now()}`
}
