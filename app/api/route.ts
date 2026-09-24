import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";

export const revalidate = 3600;

async function proxyRequest(
    req: NextRequest,
    method: "GET" | "POST"
) {
    try {
        const cookieStore = await cookies();
        const apiToken = cookieStore.get("token")?.value;

        const { searchParams } = req.nextUrl;

        const url = searchParams.get("url");

        if (!url) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Missing url parameter",
                },
                { status: 400 }
            );
        }

        const queryParams = new URLSearchParams(searchParams);

        queryParams.delete("url");

        const queryString = queryParams.toString();

        const apiUrl =
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}` +
            (queryString ? `?${queryString}` : "");

        console.log("API URL:", apiUrl);

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (apiToken) {
            headers.Authorization = `Bearer ${apiToken}`;
        }

        const config = {
            headers,
            timeout: 10000,
        };

        let response;

        if (method === "GET") {
            response = await axios.get(apiUrl, config);
        } else {
            const body = await req.json();

            response = await axios.post(
                apiUrl,
                body,
                config
            );
        }

        return NextResponse.json(
            {
                success: true,
                data: response.data,
                isAuthenticated: !!apiToken,
            },
            {
                status: response.status,
            }
        );

    } catch (error: any) {
        console.error("========== PROXY ERROR ==========");
        console.error("Message:", error?.message);
        console.error("URL:", error?.config?.url);
        console.error("Status:", error?.response?.status);
        console.error("Response:", error?.response?.data);
        console.error("=================================");

        const statusCode = error?.response?.status || 500;

        return NextResponse.json(
            {
                success: false,
                message:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Something went wrong",
                error: error?.response?.data,
            },
            { status: statusCode }
        );
    }
}

export async function GET(req: NextRequest) {
    return proxyRequest(req, "GET");
}

export async function POST(req: NextRequest) {
    return proxyRequest(req, "POST");
}