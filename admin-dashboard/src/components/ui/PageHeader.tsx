import type { ReactNode } from "react";
interface PageHeaderProps{
    title:string;
    description?:string;
    children?:ReactNode;

}
function PageHeader({title,description,children}:PageHeaderProps){
    return(
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            </div>
            {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
            {children && <div className="flex items-center gap-2">{children}</div>}
        </div>
    );
}
export default PageHeader;