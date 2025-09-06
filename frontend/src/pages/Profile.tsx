import React, { useState, useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { apiRequest } from '../lib/api';
import { Camera, Trash2, Save } from 'lucide-react';
import Header from '../components/Header';
import Button from '../components/Button';
import FormSection from '../components/FormSection';
import CharCounter from '../components/CharCounter';

export default function ProfilePage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name || '');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    user?.profilePic || null
  );
  const [removeProfilePic, setRemoveProfilePic] = useState(false);

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      return apiRequest('/profile', {
        method: 'PUT',
        body: formData,
      });
    },
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['user'], updatedUser);
      setSelectedFile(null);
      setRemoveProfilePic(false);
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setRemoveProfilePic(false);
    }
  };

  const handleRemoveProfilePic = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setRemoveProfilePic(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);

    if (selectedFile) {
      formData.append('profilePic', selectedFile);
    }

    if (removeProfilePic) {
      formData.append('removeProfilePic', 'true');
    }

    updateProfileMutation.mutate(formData);
  };

  if (!user) {
    return null;
  }

  const hasChanges = name !== user.name || selectedFile || removeProfilePic;

  return (
    <div className='profile-page-container'>
      <Header title='Notey' />
      <main className='profile-main'>
        <form className='profile-form' onSubmit={handleSubmit}>
          <FormSection title='Profilna slika'>
            <div className='profile-pic-container'>
              <div className='profile-pic-wrapper'>
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt='Pregled profila'
                    className='profile-pic-preview'
                  />
                ) : (
                  <div className='profile-pic-placeholder'>
                    <Camera size={48} />
                  </div>
                )}
              </div>
              <div className='profile-pic-actions'>
                <Button
                  leftIcon={Camera}
                  variant='outline'
                  type='button'
                  onClick={() => fileInputRef.current?.click()}
                >
                  Promijeni sliku
                </Button>
                {user.profilePic && (
                  <Button
                    leftIcon={Trash2}
                    variant='outline'
                    type='button'
                    onClick={handleRemoveProfilePic}
                  >
                    Ukloni
                  </Button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
            </div>
          </FormSection>
          <FormSection title='Ime za prikaz'>
            <div className='profile-input-wrapper'>
              <input
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='profile-input'
                placeholder='Unesi svoje ime'
                maxLength={50}
              />
              <CharCounter
                current={name.length}
                max={50}
                className='profile-input-count'
              />
            </div>
          </FormSection>
          <div className='profile-submit-section'>
            <Button
              leftIcon={Save}
              fullWidth
              loading={updateProfileMutation.isPending}
              disabled={!hasChanges}
              type='submit'
            >
              {updateProfileMutation.isPending
                ? 'Spremanje...'
                : 'Spremi promjene'}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
