/** Core domain models shared across features. */

export type Position =
  | "Goalkeeper"
  | "Defender"
  | "Midfielder"
  | "Forward";

export type TransferType = "Permanent" | "Loan" | "Free" | "Loan return";

export type TransferStatus = "Completed" | "Rumour" | "Negotiating";

export interface Club {
  id: string;
  name: string;
  shortName: string;
  country: string;
  league: string;
  city: string;
  stadium: string;
  founded: number;
  crestColor: string;
  squadSize: number;
  marketValue: number;
}

export interface Player {
  id: string;
  name: string;
  age: number;
  nationality: string;
  position: Position;
  clubId: string;
  marketValue: number;
  contractUntil: string;
  shirtNumber: number;
  height: number;
  preferredFoot: "Left" | "Right" | "Both";
  stats: PlayerStats;
}

export interface PlayerStats {
  appearances: number;
  goals: number;
  assists: number;
  minutes: number;
  rating: number;
}

export interface Transfer {
  id: string;
  playerId: string;
  fromClubId: string | null;
  toClubId: string;
  fee: number | null;
  type: TransferType;
  status: TransferStatus;
  date: string;
  window: string;
}

export interface Profile {
  id: string;
  email: string;
  fullName: string | null;
  favouriteClubId: string | null;
  bio: string | null;
  avatarUrl: string | null;
}

/** A transfer joined with its resolved player + club records for display. */
export interface EnrichedTransfer extends Transfer {
  player: Player;
  fromClub: Club | null;
  toClub: Club;
}
