import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";

export const revalidate = 3600;

export async function GET(req: NextRequest) {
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
            `${process.env.NEXT_PUBLIC_API_BASE_URL}${url}` +
            (queryString ? `?${queryString}` : "");

        console.log("API URL:", apiUrl);

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (apiToken) {
            headers.Authorization = `Bearer ${apiToken}`;
        }

        const response = await axios.get(apiUrl, {
            headers,
            timeout: 10000,
        });

        return NextResponse.json({
            success: true,
            data: response.data,
            isAuthenticated: !!apiToken,
        });

    } catch (error: any) {
        const statusCode = error?.response?.status || 500;

        const errorMessage =
            error?.response?.data?.message ||
            "Something went wrong";

        return NextResponse.json(
            {
                success: false,
                message: errorMessage,
            },
            { status: statusCode }
        );
    }
}