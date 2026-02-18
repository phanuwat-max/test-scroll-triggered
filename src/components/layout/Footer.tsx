/* ===========================
   Footer
   =========================== */
export default function Footer() {
    return (
        <footer className="relative border-t border-white/[0.04]">
            {/* Gradient line */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent" />

            <div className="container-main py-8 sm:py-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-medium text-foreground/80">
                            ปฐมนิเทศนักศึกษาใหม่
                        </p>
                        <p className="text-xs text-muted-foreground/50 mt-1">
                            ประจำปีการศึกษา 2569
                        </p>
                    </div>

                    <p className="text-[0.7rem] text-muted-foreground/40 tracking-wide">
                        © 2569 — All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}
