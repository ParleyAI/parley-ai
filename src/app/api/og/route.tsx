import type { NextRequest } from "next/server";
import { ImageResponse } from 'next/og';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // ?title=<title>
        const hasTitle = searchParams.has('title');
        const title = hasTitle
            ? searchParams.get('title')?.slice(0, 100)
            : 'My default title';

        return new ImageResponse(
            (
                <div
                    style={{
                        backgroundImage: 'url("https://res.cloudinary.com/dgg0gsyvk/image/upload/v1749738719/gradient_og_base_b453df1921.png")',
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        textAlign: 'center',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        flexWrap: 'nowrap',
                        objectFit: 'cover',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div
                        style={
                            {
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                justifyItems: 'center',
                            }
                        }
                    >
                    </div>
                    < div
                        style={{
                            fontSize: 60,
                            fontStyle: 'normal',
                            letterSpacing: '-0.025em',
                            color: 'white',
                            padding: '0 120px',
                            lineHeight: 1.4,
                            whiteSpace: 'pre-wrap',
                        }}
                    >
                        {title}
                    </div>
                </div>
            ),
            {
                width: 1024,
                height: 600,
            },
        );
    } catch (e: unknown) {
        console.log(`${(e as Error).message}`);
        return new Response(`Failed to generate the image`, {
            status: 500,
        });
    }
}