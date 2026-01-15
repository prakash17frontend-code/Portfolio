
// Add 'onClick' and '...props' to the arguments below
export const Button = ({ className = "", size = "default", children, onClick, ...props }) => {

    const baseClasses = "relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all active:scale-95";
 
    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    }
    
    const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;
    
    return (
        <button 
            className={classes} 
            onClick={onClick} // This connects the click from the Navbar
            {...props}       // This ensures other props like type="submit" also work
        >
            <span className="relative flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    )
}