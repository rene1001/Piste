import { useProjectStore } from '../../store/useProjectStore';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { 
  Package, 
  MapPin, 
  ChevronRight, 
  Grab, 
  Info, 
  Zap, 
  Layers,
  ArrowRightLeft
} from 'lucide-react';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Allocation() {
  const { chantiers, stocks } = useProjectStore();
  const [activeProjects, setActiveProjects] = useState(chantiers.slice(0, 3));
  const [inventory, setInventory] = useState(stocks);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    // Mock drag and drop logic
    console.log('Moved', result.draggableId, 'to', result.destination.droppableId);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <h1 className="text-2xl font-black text-slate-800">Allocation Dynamique</h1>
            <span className="px-2 py-0.5 bg-piste-green/10 text-piste-green text-[10px] font-black rounded-full border border-piste-green/20">LIVE</span>
          </div>
          <p className="text-slate-500 text-sm">Arbitrage et répartition des ressources critiques en temps réel.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
          <button className="px-6 py-2 bg-piste-green text-white rounded-xl font-bold text-xs shadow-lg shadow-piste-green/10">Hebdomadaire</button>
          <button className="px-6 py-2 text-slate-400 font-bold text-xs hover:text-slate-600">Mensuel</button>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Inventory Sidebar (Drageable Items) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-piste-yellow rounded-full -mr-12 -mt-12 opacity-10 blur-2xl"></div>
              <h3 className="font-black text-lg mb-6 flex items-center">
                <Package className="w-5 h-5 mr-3 text-piste-yellow" />
                Stocks Mobiles
              </h3>
              
              <Droppable droppableId="inventory">
                {(provided) => (
                  <div 
                    {...provided.droppableProps} 
                    ref={provided.innerRef}
                    className="space-y-4"
                  >
                    {inventory.map((item, index) => (
                      /* @ts-ignore */
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={cn(
                              "p-4 rounded-2xl border transition-all select-none group",
                              snapshot.isDragging 
                                ? "bg-piste-green border-white shadow-2xl scale-105 z-50" 
                                : "bg-white/5 border-white/5 hover:bg-white/10"
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <div className="overflow-hidden">
                                <p className={cn("text-xs font-bold truncate", snapshot.isDragging ? "text-white" : "text-white/80")}>{item.label}</p>
                                <p className={cn("text-[9px] font-black uppercase", snapshot.isDragging ? "text-white/60" : "text-piste-yellow")}>
                                  {item.quantity} {item.unit}
                                </p>
                              </div>
                              <Grab className={cn("w-4 h-4 shrink-0", snapshot.isDragging ? "text-white" : "text-white/20")} />
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>

              <div className="mt-8 pt-8 border-t border-white/5 text-[10px] text-white/40 font-bold uppercase tracking-widest text-center">
                Drag resources to projects
              </div>
            </div>
          </div>

          {/* Allocation Grid */}
          <div className="lg:col-span-3 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {activeProjects.map((project) => (
                <Droppable key={project.id} droppableId={project.id}>
                  {(provided, snapshot) => (
                    <div 
                      {...provided.droppableProps} 
                      ref={provided.innerRef}
                      className={cn(
                        "bg-white rounded-[2.5rem] border transition-all h-[450px] flex flex-col shadow-sm",
                        snapshot.isDraggingOver ? "border-piste-green border-2 shadow-2xl bg-piste-green/5 scale-[1.02]" : "border-slate-100"
                      )}
                    >
                      <div className="p-8 border-b border-slate-50 flex-grow-0">
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-black rounded-lg uppercase tracking-wider">{project.type}</span>
                          <span className="text-xs font-black text-piste-green">{project.progress}%</span>
                        </div>
                        <h4 className="font-black text-slate-800 text-sm leading-tight mb-2 line-clamp-1">{project.title}</h4>
                        <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase">
                          <MapPin className="w-3 h-3 mr-1 text-piste-green/50" />
                          {project.location.region}
                        </div>
                      </div>

                      <div className="flex-grow p-6 overflow-y-auto">
                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center">
                          <Layers className="w-3 h-3 mr-2" /> Dotation Active
                        </h5>
                        <div className="space-y-3">
                          {project.resources.length > 0 ? project.resources.map(r => (
                            <div key={r.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-piste-yellow transition-colors">
                              <div>
                                <p className="text-xs font-bold text-slate-700">{r.label}</p>
                                <p className="text-[9px] text-slate-400 font-bold uppercase">{r.quantity} {r.unit}</p>
                              </div>
                              <Grab className="w-3 h-3 text-slate-200 group-hover:text-piste-yellow" />
                            </div>
                          )) : (
                            <div className="py-12 text-center">
                              <p className="text-xs font-bold text-slate-300 uppercase italic">Aucune ressource affectée</p>
                            </div>
                          )}
                          {provided.placeholder}
                        </div>
                      </div>

                      <div className="p-6 h-20 flex-grow-0">
                        <div className="flex items-center justify-between p-3 bg-piste-green/10 rounded-xl">
                          <div className="flex items-center text-piste-green">
                            <Zap className="w-4 h-4 mr-2" />
                            <span className="text-[10px] font-black uppercase">Priorité Élevée</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-piste-green" />
                        </div>
                      </div>
                    </div>
                  )}
                </Droppable>
              ))}
              
              {/* Virtual Project for "New" */}
              <div className="bg-slate-100/50 rounded-[2.5rem] border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-slate-400 text-center space-y-4 group cursor-pointer hover:bg-slate-100 transition-all">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <span className="text-4xl leading-none">+</span>
                </div>
                <p className="text-xs font-black uppercase tracking-widest">Inclure un autre chantier dans l'arbitrage</p>
              </div>
            </div>

            {/* Bottom Scoreboard */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-piste-green rounded-2xl flex items-center justify-center text-white shadow-xl shadow-piste-green/20">
                  <ArrowRightLeft className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800">Score d'Optimisation</h3>
                  <p className="text-slate-500 text-sm">Ressources allouées vs Besoins critiques</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-12">
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Utilisation Gloable</p>
                  <p className="text-3xl font-black text-piste-green">92%</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Temps de Réaction</p>
                  <p className="text-3xl font-black text-piste-yellow">2.4h</p>
                </div>
                <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-black transition-all transform hover:scale-[1.05]">
                  Figer le Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </DragDropContext>
    </div>
  );
}
