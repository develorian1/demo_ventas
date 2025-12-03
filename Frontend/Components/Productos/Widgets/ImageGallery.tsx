"use client";

import React, { useState, useRef } from 'react';
import { Upload, X, MoveUp, MoveDown, Image as ImageIcon } from 'lucide-react';
import styles from './ImageGallery.module.css';

export interface ImageItem {
  id: string;
  url: string;
  file?: File;
  order: number;
}

interface ImageGalleryProps {
  images?: ImageItem[];
  onChange?: (images: ImageItem[]) => void;
  maxImages?: number;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ 
  images = [],
  onChange,
  maxImages = 10
}) => {
  const [imageList, setImageList] = useState<ImageItem[]>(images);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: ImageItem[] = [];
    const remainingSlots = maxImages - imageList.length;

    Array.from(files).slice(0, remainingSlots).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const id = `img-${Date.now()}-${Math.random()}`;
        const url = URL.createObjectURL(file);
        newImages.push({
          id,
          url,
          file,
          order: imageList.length + newImages.length
        });
      }
    });

    const updatedImages = [...imageList, ...newImages];
    setImageList(updatedImages);
    onChange?.(updatedImages);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = (id: string) => {
    const updatedImages = imageList
      .filter(img => img.id !== id)
      .map((img, index) => ({ ...img, order: index }));
    setImageList(updatedImages);
    onChange?.(updatedImages);
  };

  const handleMove = (id: string, direction: 'up' | 'down') => {
    const index = imageList.findIndex(img => img.id === id);
    if (index === -1) return;

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= imageList.length) return;

    const updatedImages = [...imageList];
    [updatedImages[index], updatedImages[newIndex]] = [updatedImages[newIndex], updatedImages[index]];
    
    // Update order
    updatedImages.forEach((img, idx) => {
      img.order = idx;
    });

    setImageList(updatedImages);
    onChange?.(updatedImages);
  };

  const canAddMore = imageList.length < maxImages;

  return (
    <div className={styles.imageGalleryContainer}>
      <h3 className={styles.widgetTitle}>2.B.4. Galería de imágenes</h3>
      
      {canAddMore && (
        <div className={styles.uploadArea}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className={styles.fileInput}
            id="image-upload"
          />
          <label htmlFor="image-upload" className={styles.uploadLabel}>
            <Upload className={styles.uploadIcon} size={24} />
            <span>Haga clic para subir imágenes</span>
            <small>Máximo {maxImages} imágenes</small>
          </label>
        </div>
      )}

      {imageList.length > 0 && (
        <div className={styles.imagesGrid}>
          {imageList.map((image, index) => (
            <div key={image.id} className={styles.imageItem}>
              <div className={styles.imageWrapper}>
                <img src={image.url} alt={`Producto ${index + 1}`} className={styles.image} />
                <div className={styles.imageOverlay}>
                  <button
                    className={styles.imageButton}
                    onClick={() => handleMove(image.id, 'up')}
                    disabled={index === 0}
                    title="Mover arriba"
                  >
                    <MoveUp size={16} />
                  </button>
                  <button
                    className={styles.imageButton}
                    onClick={() => handleMove(image.id, 'down')}
                    disabled={index === imageList.length - 1}
                    title="Mover abajo"
                  >
                    <MoveDown size={16} />
                  </button>
                  <button
                    className={styles.imageButton}
                    onClick={() => handleRemove(image.id)}
                    title="Eliminar"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              <div className={styles.imageOrder}>
                {index === 0 && <span className={styles.primaryBadge}>Principal</span>}
                <span className={styles.orderNumber}>#{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {imageList.length === 0 && (
        <div className={styles.emptyState}>
          <ImageIcon className={styles.emptyIcon} size={48} />
          <p>No hay imágenes subidas</p>
          <small>Sube imágenes para mostrar en la galería del producto</small>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;

