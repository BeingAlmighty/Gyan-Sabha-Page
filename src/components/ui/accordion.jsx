"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const AccordionContext = React.createContext({
  activeItem: null,
  setActiveItem: () => {},
  type: "single"
})

const AccordionItemContext = React.createContext(null)

function Accordion({ type = "single", collapsible = false, className, children, ...props }) {
  const [activeItem, setActiveItem] = React.useState(null)
  
  const handleSetActive = React.useCallback((value) => {
    if (type === "single") {
      if (collapsible && activeItem === value) {
        setActiveItem(null)
      } else {
        setActiveItem(value)
      }
    }
  }, [activeItem, type, collapsible])

  return (
    <AccordionContext.Provider value={{ activeItem, setActiveItem: handleSetActive, type }}>
      <div className={cn("space-y-1", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

function AccordionItem({ value, className, children, ...props }) {
  return (
    <AccordionItemContext.Provider value={value}>
      <div className={cn("border-b border-gray-200 last:border-b-0", className)} {...props}>
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}

function AccordionTrigger({ className, children, ...props }) {
  const { activeItem, setActiveItem } = React.useContext(AccordionContext)
  const value = React.useContext(AccordionItemContext)
  const isActive = activeItem === value

  return (
    <motion.button
      className={cn(
        "w-full px-6 py-4 font-semibold transition-all text-left flex items-center justify-between rounded-xl group",
        isActive ? "bg-blue-100 text-blue-700" : "bg-white text-gray-700 hover:bg-gray-50",
        className
      )}
      onClick={() => setActiveItem(value)}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      <span className="group-hover:underline group-hover:decoration-2">{children}</span>
      <motion.div
        animate={{ rotate: isActive ? 180 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <ChevronDownIcon className="size-4 shrink-0 text-white" />
      </motion.div>
    </motion.button>
  )
}

function AccordionContent({ className, children, ...props }) {
  const { activeItem } = React.useContext(AccordionContext)
  const value = React.useContext(AccordionItemContext)
  const isActive = activeItem === value

  return (
    <motion.div
      initial={false}
      animate={{
        height: isActive ? "auto" : 0,
        opacity: isActive ? 1 : 0
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className={cn("px-6 py-4 text-sm", className)} {...props}>
        {children}
      </div>
    </motion.div>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
