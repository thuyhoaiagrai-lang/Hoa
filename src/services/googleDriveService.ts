/**
 * Service for interacting with Google Drive API
 */

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCOPES = 'https://www.googleapis.com/auth/drive.file';

export interface GoogleDriveFile {
  id: string;
  name: string;
  webViewLink: string;
}

class GoogleDriveService {
  private tokenClient: any = null;
  private accessToken: string | null = null;

  constructor() {
    this.initGIS();
  }

  private initGIS() {
    if (typeof window === 'undefined') return;
    
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = () => {
      this.tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: (response: any) => {
          if (response.error !== undefined) {
            throw response;
          }
          this.accessToken = response.access_token;
          console.log('Google Access Token acquired');
        },
      });
    };
    document.body.appendChild(script);
  }

  public async authenticate(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.tokenClient) {
        reject(new Error('Google Identity Services not initialized'));
        return;
      }

      this.tokenClient.callback = (response: any) => {
        if (response.error !== undefined) {
          reject(response);
          return;
        }
        this.accessToken = response.access_token;
        resolve(response.access_token);
      };

      this.tokenClient.requestAccessToken({ prompt: 'consent' });
    });
  }

  public async createFolder(name: string): Promise<string> {
    if (!this.accessToken) throw new Error('Not authenticated');

    const response = await fetch('https://www.googleapis.com/drive/v3/files', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return data.id;
  }

  public async uploadFile(file: File, folderId?: string): Promise<GoogleDriveFile> {
    if (!this.accessToken) throw new Error('Not authenticated');

    const metadata = {
      name: file.name,
      parents: folderId ? [folderId] : [],
    };

    const formData = new FormData();
    formData.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    formData.append('file', file);

    const response = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
        body: formData,
      }
    );

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    
    // Set permissions to anyone with link can view (optional, but good for teacher)
    await fetch(`https://www.googleapis.com/drive/v3/files/${data.id}/permissions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role: 'reader',
        type: 'anyone',
      }),
    });

    return data;
  }

  public isConnected(): boolean {
    return !!this.accessToken;
  }
}

export const driveService = new GoogleDriveService();
