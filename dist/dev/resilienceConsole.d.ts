interface ResilienceControls {
    failAds(): void;
    failReviews(): void;
    failSecondaryServices(): void;
    recover(): void;
    status(): {
        forceAdFailure: boolean;
        forceReviewFailure: boolean;
    };
}
declare global {
    interface Window {
        cineResilience: ResilienceControls;
    }
}
interface ExposeResilienceControlsParams {
    reload: () => void | Promise<void>;
}
export declare function exposeResilienceControls({ reload }: ExposeResilienceControlsParams): void;
export {};
//# sourceMappingURL=resilienceConsole.d.ts.map