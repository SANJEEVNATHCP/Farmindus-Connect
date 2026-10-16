export type SupplyStatus = "available" | "reserved" | "sold" | "expired" | string;
export type DemandStatus = "open" | "matched" | "closed" | string;
export type OrderStatus = "pending" | "approved" | "rejected" | "completed" | string;
export type TaskStatus = "open" | "in_progress" | "done" | string;

export type Supply = {
  id: string;
  farmer_id: string;
  material: string;
  quantity_tonnes: number;
  location: string;
  quality: string;
  asking_price_per_tonne: number;
  available_until: string;
  status: SupplyStatus;
  created_at: string;
};

export type Demand = {
  id: string;
  manufacturer_id: string;
  material: string;
  quantity_tonnes: number;
  location: string;
  max_price_per_tonne: number;
  required_by: string;
  status: DemandStatus;
  created_at: string;
};

export type Order = {
  id: string;
  supply_id?: string;
  demand_id?: string;
  manufacturer_id?: string;
  farmer_id?: string;
  quantity_tonnes?: number;
  total_amount?: number;
  status: OrderStatus;
  created_at?: string;
  [key: string]: unknown;
};

export type Task = {
  id: string;
  title?: string;
  description?: string;
  assigned_to?: string;
  status: TaskStatus;
  due_date?: string;
  created_at?: string;
  [key: string]: unknown;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://young-paper-ecc9.sanjeevnath710.workers.dev";

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
    });
    const payload = await response.json().catch(() => null) as { success?: boolean; message?: string; error?: string } & T;
    if (!response.ok || payload?.success === false) {
      throw new ApiError(payload?.message || payload?.error || `Request failed (${response.status})`, response.status);
    }
    return payload;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError("The network is unavailable. Try again in a moment.");
  }
}

export function apiBaseUrl() { return API_BASE; }
export function listSupplies() { return request<{ supplies: Supply[]; count: number }>("/api/supplies"); }
export function createSupply(input: Omit<Supply, "id" | "farmer_id" | "status" | "created_at"> & { farmer_id?: string }) { return request<{ supply: Supply }>("/api/supplies", { method: "POST", body: JSON.stringify(input) }); }
export function updateSupply(id: string, input: Partial<Supply>) { return request<{ supply: Supply }>(`/api/supplies/${id}`, { method: "PATCH", body: JSON.stringify(input) }); }
export function listDemands() { return request<{ demands: Demand[]; count: number }>("/api/demands"); }
export function createDemand(input: Omit<Demand, "id" | "manufacturer_id" | "status" | "created_at"> & { manufacturer_id?: string }) { return request<{ demand: Demand }>("/api/demands", { method: "POST", body: JSON.stringify(input) }); }
export function listMatches(demandId: string) { return request<{ matches: Supply[]; count?: number }>(`/api/matches/${demandId}`); }
export function listOrders() { return request<{ orders: Order[]; count?: number }>("/api/orders"); }
export function createOrder(input: Record<string, unknown>) { return request<{ order: Order }>("/api/orders", { method: "POST", body: JSON.stringify(input) }); }
export function approveOrder(id: string) { return request<{ order: Order }>(`/api/orders/${id}/approve`, { method: "POST" }); }
export function rejectOrder(id: string) { return request<{ order: Order }>(`/api/orders/${id}/reject`, { method: "POST" }); }
export function listTasks() { return request<{ tasks: Task[]; count?: number }>("/api/tasks"); }
export function createTask(input: Record<string, unknown>) { return request<{ task: Task }>("/api/tasks", { method: "POST", body: JSON.stringify(input) }); }
export function updateTask(id: string, input: Partial<Task>) { return request<{ task: Task }>(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(input) }); }
