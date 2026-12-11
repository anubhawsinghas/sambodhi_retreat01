'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Save, Upload, X } from 'lucide-react';
import type { LiveMenuCategoryGroup, LiveMenuItem } from '@/data/dining/live-menu';
import type { BlogPostIndexItem, SocialLinksMap } from '@/lib/cms-overrides';
import type {
  DiningVenue,
  EventVenue,
  Experience,
  Property,
  PropertySlug,
  Room,
  VerificationStatus,
} from '@/types/content';
import styles from './AdminDashboard.module.css';

export type ContentModalState =
  | { type: 'property'; property: Property }
  | { type: 'room'; propertySlug: PropertySlug; room: Room }
  | { type: 'dining_venue'; propertySlug: PropertySlug; venue: DiningVenue }
  | { type: 'event_venue'; propertySlug: PropertySlug; venue: EventVenue }
  | { type: 'experience'; propertySlug: PropertySlug; experience: Experience }
  | { type: 'menu_item'; index: number; item: LiveMenuItem }
  | { type: 'blog_post'; index: number; post: BlogPostIndexItem }
  | { type: 'social_links'; socialLinks: SocialLinksMap }
  | null;

interface AdminContentModalsProps {
  modal: ContentModalState;
  menuGroups: LiveMenuCategoryGroup[];
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}

export function AdminContentModals({
  modal,
  menuGroups,
  isSaving,
  onClose,
  onSave,
}: AdminContentModalsProps) {
  if (!modal) return null;

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className={styles.modal}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {modal.type === 'property' ? (
          <PropertyEditForm
            key={modal.property.slug}
            property={modal.property}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'room' ? (
          <RoomEditForm
            key={`${modal.propertySlug}-${modal.room.id}`}
            propertySlug={modal.propertySlug}
            room={modal.room}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'dining_venue' ? (
          <DiningVenueEditForm
            key={`${modal.propertySlug}-${modal.venue.id}`}
            propertySlug={modal.propertySlug}
            venue={modal.venue}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'menu_item' ? (
          <MenuItemEditForm
            key={`menu-${modal.index}-${modal.item.name}`}
            index={modal.index}
            item={modal.item}
            menuGroups={menuGroups}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'blog_post' ? (
          <BlogPostEditForm
            key={`blog-${modal.index}-${modal.post.slug}`}
            index={modal.index}
            post={modal.post}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'social_links' ? (
          <SocialLinksEditForm
            key="social-links"
            socialLinks={modal.socialLinks}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'event_venue' ? (
          <EventVenueEditForm
            key={`event-venue-${modal.propertySlug}-${modal.venue.id}`}
            propertySlug={modal.propertySlug}
            venue={modal.venue}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}

        {modal.type === 'experience' ? (
          <ExperienceEditForm
            key={`experience-${modal.propertySlug}-${modal.experience.id}`}
            propertySlug={modal.propertySlug}
            experience={modal.experience}
            isSaving={isSaving}
            onClose={onClose}
            onSave={onSave}
          />
        ) : null}
      </div>
    </div>
  );
}

function ModalHeader({
  title,
  subtitle,
  onClose,
}: {
  title: string;
  subtitle: string;
  onClose: () => void;
}) {
  return (
    <div className={styles.modalHeader}>
      <div>
        <h2 className={styles.cardTitle}>{title}</h2>
        <p className={styles.cardDesc}>{subtitle}</p>
      </div>
      <button
        type="button"
        className={styles.btn}
        onClick={onClose}
        aria-label="Close editor"
      >
        <X size={16} />
      </button>
    </div>
  );
}

function ImageUploadField({
  label,
  folder,
  value,
  onChange,
}: {
  label: string;
  folder: 'properties' | 'rooms' | 'dining' | 'menu' | 'blog';
  value: string;
  onChange: (nextUrl: string) => void;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        url?: string;
        error?: string;
      } | null;

      if (!res.ok || !payload?.ok || !payload.url) {
        setUploadError(payload?.error || 'Upload failed.');
        return;
      }

      onChange(payload.url);
    } catch {
      setUploadError('Network error while uploading image.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel}>{label}</label>
      <div className={styles.imageUploadBox}>
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt={label} className={styles.imagePreview} />
        ) : (
          <div className={styles.imagePreview} />
        )}
        <div className={styles.imageUploadControls}>
          <input
            className={styles.input}
            value={value}
            placeholder="/images/..."
            onChange={(e) => onChange(e.target.value)}
          />
          <div className={styles.imageUploadActions}>
            <label
              className={`${styles.btn} ${styles.btnCompact}`}
              style={{ cursor: isUploading ? 'wait' : 'pointer' }}
            >
              <Upload size={13} />
              <span>{isUploading ? 'Uploading…' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/webp,image/png,image/jpeg,image/avif"
                style={{ display: 'none' }}
                disabled={isUploading}
                onChange={handleFileChange}
              />
            </label>
            {uploadError ? (
              <span style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: 600 }}>
                {uploadError}
              </span>
            ) : (
              <span className={styles.cardDesc}>WebP, PNG, JPEG or AVIF (max 4 MB)</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyEditForm({
  property,
  isSaving,
  onClose,
  onSave,
}: {
  property: Property;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [name, setName] = useState(property.name);
  const [tagline, setTagline] = useState(property.tagline);
  const [locationLabel, setLocationLabel] = useState(property.locationLabel);
  const [phones, setPhones] = useState(property.contact.phones.join(', '));
  const [conciergePhone, setConciergePhone] = useState(
    property.contact.conciergePhone ?? ''
  );
  const [emails, setEmails] = useState(property.contact.emails.join(', '));
  const [address, setAddress] = useState(property.contact.address ?? '');
  const [heroImageSrc, setHeroImageSrc] = useState(
    property.heroImages[0]?.src ?? ''
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'update_property',
      slug: property.slug,
      data: {
        name,
        tagline,
        locationLabel,
        phones: phones
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        conciergePhone,
        emails: emails
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        address,
        heroImageSrc,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={`Edit ${property.name}`}
        subtitle="Update property metadata, hero image, and verified contact details"
        onClose={onClose}
      />
      <ImageUploadField
        label="Property Hero Image"
        folder="properties"
        value={heroImageSrc}
        onChange={setHeroImageSrc}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Property Name</label>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Tagline</label>
        <input
          className={styles.input}
          value={tagline}
          onChange={(e) => setTagline(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Location Label</label>
        <input
          className={styles.input}
          value={locationLabel}
          onChange={(e) => setLocationLabel(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Phones (comma-separated)</label>
        <input
          className={styles.input}
          value={phones}
          onChange={(e) => setPhones(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Concierge Phone</label>
        <input
          className={styles.input}
          value={conciergePhone}
          onChange={(e) => setConciergePhone(e.target.value)}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Emails (comma-separated)</label>
        <input
          className={styles.input}
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Address</label>
        <input
          className={styles.input}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Property'}</span>
        </button>
      </div>
    </form>
  );
}

function RoomEditForm({
  propertySlug,
  room,
  isSaving,
  onClose,
  onSave,
}: {
  propertySlug: PropertySlug;
  room: Room;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [name, setName] = useState(room.name);
  const [category, setCategory] = useState<Room['category']>(room.category);
  const [capacityLabel, setCapacityLabel] = useState(room.capacityLabel);
  const [bedType, setBedType] = useState(room.bedType ?? '');
  const [priceDisplayText, setPriceDisplayText] = useState(room.price.displayText);
  const [priceAmount, setPriceAmount] = useState(
    room.price.amount !== undefined ? String(room.price.amount) : ''
  );
  const [summary, setSummary] = useState(room.summary);
  const [description, setDescription] = useState(room.description);
  const [amenities, setAmenities] = useState(room.amenities.join('\n'));
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>(
    room.verificationStatus
  );
  const [imageSrc, setImageSrc] = useState(room.images[0]?.src ?? '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(priceAmount);
    void onSave({
      action: 'update_room',
      property: propertySlug,
      roomId: room.id,
      data: {
        name,
        category,
        capacityLabel,
        bedType,
        priceDisplayText,
        priceAmount:
          priceAmount.trim() !== '' && Number.isFinite(numericAmount)
            ? numericAmount
            : undefined,
        summary,
        description,
        amenities: amenities
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        verificationStatus,
        imageSrc,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={`Edit ${room.name}`}
        subtitle={`Property: ${propertySlug}`}
        onClose={onClose}
      />
      <ImageUploadField
        label="Room / Cottage Image"
        folder="rooms"
        value={imageSrc}
        onChange={setImageSrc}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Room / Cottage Name</label>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Category</label>
          <select
            className={styles.select}
            value={category}
            onChange={(e) => setCategory(e.target.value as Room['category'])}
          >
            <option value="cottage">Cottage</option>
            <option value="room">Room</option>
            <option value="suite">Suite</option>
          </select>
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Verification</label>
          <select
            className={styles.select}
            value={verificationStatus}
            onChange={(e) =>
              setVerificationStatus(e.target.value as VerificationStatus)
            }
          >
            <option value="verified">verified</option>
            <option value="placeholder">placeholder</option>
            <option value="external-pending">external-pending</option>
          </select>
        </div>
      </div>
      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Capacity</label>
          <input
            className={styles.input}
            style={{ minWidth: 0 }}
            value={capacityLabel}
            onChange={(e) => setCapacityLabel(e.target.value)}
            required
          />
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Bed Type</label>
          <input
            className={styles.input}
            style={{ minWidth: 0 }}
            value={bedType}
            onChange={(e) => setBedType(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Tariff Display</label>
          <input
            className={styles.input}
            style={{ minWidth: 0 }}
            value={priceDisplayText}
            onChange={(e) => setPriceDisplayText(e.target.value)}
            required
          />
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Tariff Amount (INR)</label>
          <input
            type="number"
            className={styles.input}
            style={{ minWidth: 0 }}
            value={priceAmount}
            onChange={(e) => setPriceAmount(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Summary</label>
        <input
          className={styles.input}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Description</label>
        <textarea
          className={styles.input}
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Amenities (one per line)</label>
        <textarea
          className={styles.input}
          rows={4}
          value={amenities}
          onChange={(e) => setAmenities(e.target.value)}
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Room'}</span>
        </button>
      </div>
    </form>
  );
}

function DiningVenueEditForm({
  propertySlug,
  venue,
  isSaving,
  onClose,
  onSave,
}: {
  propertySlug: PropertySlug;
  venue: DiningVenue;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [name, setName] = useState(venue.name);
  const [description, setDescription] = useState(venue.description);
  const [digitalMenuUrl, setDigitalMenuUrl] = useState(venue.digitalMenuUrl ?? '');
  const [imageSrc, setImageSrc] = useState(venue.images[0]?.src ?? '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'update_dining_venue',
      property: propertySlug,
      venueId: venue.id,
      data: { name, description, digitalMenuUrl, imageSrc },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={`Edit ${venue.name}`}
        subtitle={`Dining Venue · ${propertySlug}`}
        onClose={onClose}
      />
      <ImageUploadField
        label="Dining Venue Image"
        folder="dining"
        value={imageSrc}
        onChange={setImageSrc}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Venue Name</label>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Description</label>
        <textarea
          className={styles.input}
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Digital Menu URL</label>
        <input
          className={styles.input}
          value={digitalMenuUrl}
          onChange={(e) => setDigitalMenuUrl(e.target.value)}
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Venue'}</span>
        </button>
      </div>
    </form>
  );
}

function MenuItemEditForm({
  index,
  item,
  menuGroups,
  isSaving,
  onClose,
  onSave,
}: {
  index: number;
  item: LiveMenuItem;
  menuGroups: LiveMenuCategoryGroup[];
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [name, setName] = useState(item.name);
  const [category, setCategory] = useState(item.category);
  const [group, setGroup] = useState<LiveMenuItem['group']>(item.group);
  const [price, setPrice] = useState(item.price);
  const [diet, setDiet] = useState<LiveMenuItem['diet']>(item.diet);
  const [image, setImage] = useState(item.image);
  const [bestseller, setBestseller] = useState(Boolean(item.bestseller));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'save_menu_item',
      index,
      data: { name, category, group, price, diet, image, bestseller },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={index === -1 ? 'Add Menu Item' : `Edit ${item.name}`}
        subtitle="Live Digital Menu Catalog"
        onClose={onClose}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Dish Name</label>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Menu Group</label>
          <select
            className={styles.select}
            value={group}
            onChange={(e) => setGroup(e.target.value as LiveMenuItem['group'])}
          >
            {menuGroups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Category</label>
          <input
            className={styles.input}
            style={{ minWidth: 0 }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>
      </div>
      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Price</label>
          <input
            className={styles.input}
            style={{ minWidth: 0 }}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Diet</label>
          <select
            className={styles.select}
            value={diet}
            onChange={(e) => setDiet(e.target.value as LiveMenuItem['diet'])}
          >
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
            <option value="both">Both</option>
          </select>
        </div>
      </div>
      <ImageUploadField
        label="Dish Image"
        folder="menu"
        value={image}
        onChange={setImage}
      />
      <label className={styles.filterGroup} style={{ fontSize: '0.86rem' }}>
        <input
          type="checkbox"
          checked={bestseller}
          onChange={(e) => setBestseller(e.target.checked)}
        />
        <span>Mark as Bestseller</span>
      </label>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Dish'}</span>
        </button>
      </div>
    </form>
  );
}

function BlogPostEditForm({
  index,
  post,
  isSaving,
  onClose,
  onSave,
}: {
  index: number;
  post: BlogPostIndexItem;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [tags, setTags] = useState(post.tags.join(', '));
  const [coverSrc, setCoverSrc] = useState(post.coverSrc);
  const [coverAlt, setCoverAlt] = useState(post.coverAlt);
  const [legacyAspxPath, setLegacyAspxPath] = useState(post.legacyAspxPath);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'save_blog_post',
      index,
      data: {
        title,
        slug,
        excerpt,
        tags: tags
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        coverSrc,
        coverAlt,
        legacyAspxPath,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={index === -1 ? 'Add Journal Article' : 'Edit Journal Article'}
        subtitle="Editorial Blog Index"
        onClose={onClose}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Title</label>
        <input
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Slug</label>
        <input
          className={styles.input}
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Excerpt</label>
        <textarea
          className={styles.input}
          rows={3}
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Tags (comma-separated)</label>
        <input
          className={styles.input}
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
      </div>
      <ImageUploadField
        label="Cover Image"
        folder="blog"
        value={coverSrc}
        onChange={setCoverSrc}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Legacy ASPX Path</label>
        <input
          className={styles.input}
          value={legacyAspxPath}
          onChange={(e) => setLegacyAspxPath(e.target.value)}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Cover Alt Text</label>
        <input
          className={styles.input}
          value={coverAlt}
          onChange={(e) => setCoverAlt(e.target.value)}
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Article'}</span>
        </button>
      </div>
    </form>
  );
}

function SocialLinksEditForm({
  socialLinks,
  isSaving,
  onClose,
  onSave,
}: {
  socialLinks: SocialLinksMap;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [instagram, setInstagram] = useState(socialLinks.instagram);
  const [facebook, setFacebook] = useState(socialLinks.facebook);
  const [twitter, setTwitter] = useState(socialLinks.twitter);
  const [linkedin, setLinkedin] = useState(socialLinks.linkedin);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'update_social_links',
      data: { instagram, facebook, twitter, linkedin },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title="Edit Social Channels"
        subtitle="Update official social media URLs for Sambodhi Retreat"
        onClose={onClose}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Instagram URL</label>
        <input
          type="url"
          className={styles.input}
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Facebook URL</label>
        <input
          type="url"
          className={styles.input}
          value={facebook}
          onChange={(e) => setFacebook(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Twitter / X URL</label>
        <input
          type="url"
          className={styles.input}
          value={twitter}
          onChange={(e) => setTwitter(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>LinkedIn URL</label>
        <input
          type="url"
          className={styles.input}
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          required
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Social Links'}</span>
        </button>
      </div>
    </form>
  );
}

function EventVenueEditForm({
  propertySlug,
  venue,
  isSaving,
  onClose,
  onSave,
}: {
  propertySlug: PropertySlug;
  venue: EventVenue;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [title, setTitle] = useState(venue.title);
  const [category, setCategory] = useState<EventVenue['category']>(venue.category);
  const [capacityLabel, setCapacityLabel] = useState(venue.capacityLabel || '');
  const [description, setDescription] = useState(venue.description);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>(
    venue.verificationStatus
  );
  const [imageSrc, setImageSrc] = useState(venue.image?.src || '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'update_event_venue',
      property: propertySlug,
      venueId: venue.id,
      data: {
        title,
        category,
        capacityLabel,
        description,
        verificationStatus,
        imageSrc,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={`Edit ${venue.title}`}
        subtitle={`${propertySlug} · Event Venue`}
        onClose={onClose}
      />
      <ImageUploadField
        label="Venue Cover Image"
        folder="properties"
        value={imageSrc}
        onChange={setImageSrc}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Venue Title</label>
        <input
          type="text"
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Category</label>
          <select
            className={styles.select}
            value={category}
            onChange={(e) => setCategory(e.target.value as EventVenue['category'])}
          >
            <option value="wedding">Wedding</option>
            <option value="banquet">Banquet</option>
            <option value="conference">Conference</option>
            <option value="reception">Reception</option>
            <option value="dining">Dining</option>
            <option value="celebration">Celebration</option>
            <option value="tour">Tour</option>
          </select>
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Capacity Label</label>
          <input
            type="text"
            className={styles.input}
            value={capacityLabel}
            onChange={(e) => setCapacityLabel(e.target.value)}
            placeholder="e.g. Up to 350 guests"
          />
        </div>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Verification Status</label>
        <select
          className={styles.select}
          value={verificationStatus}
          onChange={(e) => setVerificationStatus(e.target.value as VerificationStatus)}
        >
          <option value="verified">verified</option>
          <option value="placeholder">placeholder</option>
          <option value="external-pending">external-pending</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Description</label>
        <textarea
          rows={3}
          className={styles.input}
          style={{ resize: 'vertical' }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Venue'}</span>
        </button>
      </div>
    </form>
  );
}

function ExperienceEditForm({
  propertySlug,
  experience,
  isSaving,
  onClose,
  onSave,
}: {
  propertySlug: PropertySlug;
  experience: Experience;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [title, setTitle] = useState(experience.title);
  const [description, setDescription] = useState(experience.description);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>(
    experience.verificationStatus
  );
  const [imageSrc, setImageSrc] = useState(experience.image?.src || '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      action: 'update_experience',
      property: propertySlug,
      experienceId: experience.id,
      data: {
        title,
        description,
        verificationStatus,
        imageSrc,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <ModalHeader
        title={`Edit ${experience.title}`}
        subtitle={`${propertySlug} · Experience`}
        onClose={onClose}
      />
      <ImageUploadField
        label="Experience Image"
        folder="properties"
        value={imageSrc}
        onChange={setImageSrc}
      />
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Title</label>
        <input
          type="text"
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Verification Status</label>
        <select
          className={styles.select}
          value={verificationStatus}
          onChange={(e) => setVerificationStatus(e.target.value as VerificationStatus)}
        >
          <option value="verified">verified</option>
          <option value="placeholder">placeholder</option>
          <option value="external-pending">external-pending</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Description</label>
        <textarea
          rows={3}
          className={styles.input}
          style={{ resize: 'vertical' }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>
      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save Experience'}</span>
        </button>
      </div>
    </form>
  );
}
