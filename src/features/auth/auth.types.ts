export interface RegisterPayload {
	name: string;
	businessName: string;
	email: string;
	password: string;
}

export interface LoginPayload {
	email: string;
	password: string;
}

export interface MerchantProfile {
	id: string;
	name: string;
	businessName: string;
	email: string;
}

export interface RegisterResponse {
	accessToken: string;
	tokenType: "Bearer";
	merchant: MerchantProfile;
}

export interface LoginResponse {
	accessToken: string;
	tokenType: "Bearer";
}
