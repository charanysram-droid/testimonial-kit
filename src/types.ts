export type Space = {
  id: string;
  user_id: string;
  name: string;
  logo_url: string | null;
  slug: string;
  created_at: string;
};

export type Testimonial = {
  id: string;
  space_id: string;
  name: string;
  role: string | null;
  company: string | null;
  text: string;
  video_url: string | null;
  approved: boolean;
  created_at: string;
};

export type UserProfile = {
  id: string;
  email: string | null;
  paid: boolean;
  created_at: string;
};
