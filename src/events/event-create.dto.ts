export class EventTypeDto {
  event_type_id?: number;
  first_time_name?: string;
  second_time_name?: string;
  priority_entity?: string;
  limit_of_entity?: number;
  name?: string;
}

export class CreateEventDto {
  user_id?: number;
  event_type_id?: number;
  eventTypes?: EventTypeDto; // <-- Added this
  event_date?: string | Date;
  gathering_time?: string | Date;
  starts_at?: string | Date;
  created_at?: string | Date;
  hall_name?: string;
  hall_address?: string;
  hall_nav_link?: string;
  show_hebrew_date?: boolean;
  main_color?: string;
  image_url?: string;
  has_entities?: boolean;
  num_entity_pairss?: number;
  full_name_invitation?: string;
}
export class CreateEntityDto {
  event_id?: number;
  entities_names?: string;
  side?: string;
}
