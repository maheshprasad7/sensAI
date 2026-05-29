import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useStore, Skill } from '@/store/useStore';

export function GenomeGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { skills, filter, setFilter, selectSkill, selected_skill_id } = useStore();

  useEffect(() => {
    if (!containerRef.current || skills.length === 0) return;

    const width = containerRef.current.clientWidth;
    const height = 400;
    
    // Clear previous
    d3.select(containerRef.current).selectAll("*").remove();

    const svg = d3.select(containerRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [-width / 2, -height / 2, width, height].join(' '));

    const getColor = (label: string) => {
      if (label === 'Fresh') return '#1D9E75';
      if (label === 'Aging') return '#EF9F27';
      return '#D85A30';
    };

    const getRadius = (proficiency: number) => {
      return (proficiency / 5) * 20 + 10; // 10 to 30 range
    };

    const nodes = [
      { id: 'center', name: 'You', isCenter: true, radius: 40, color: '#ffcc00' },
      ...skills.map(s => ({
        ...s,
        isCenter: false,
        radius: getRadius(s.proficiency),
        color: getColor(s.freshness_label)
      }))
    ];

    const links = skills.map(s => ({
      source: 'center',
      target: s.id
    }));

    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(120))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("collide", d3.forceCollide().radius((d: any) => d.radius + 10))
      .force("x", d3.forceX())
      .force("y", d3.forceY());

    const link = svg.append("g")
      .attr("stroke", "rgba(255,255,255,0.1)")
      .attr("stroke-width", 2)
      .selectAll("line")
      .data(links)
      .join("line");

    const nodeGroup = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("cursor", d => d.isCenter ? "default" : "pointer")
      .style("opacity", (d: any) => {
        if (d.isCenter) return 1;
        if (filter !== 'all' && d.freshness_label.toLowerCase() !== filter) return 0.2;
        return 1;
      })
      .on("click", (event, d: any) => {
        if (!d.isCenter) {
          selectSkill(d.id);
        }
      });

    // Add pulse rings for urgency
    nodeGroup.filter((d: any) => !d.isCenter && (d.freshness_label === 'Stale' || d.freshness_label === 'Aging'))
      .append("circle")
      .attr("r", (d: any) => d.radius)
      .attr("fill", "none")
      .attr("stroke", (d: any) => d.color)
      .attr("stroke-width", 2)
      .style("opacity", 0.8)
      .append("animate")
      .attr("attributeName", "r")
      .attr("values", (d: any) => `${d.radius};${d.radius + 15};${d.radius}`)
      .attr("dur", (d: any) => d.freshness_label === 'Stale' ? "1.5s" : "3s")
      .attr("repeatCount", "indefinite");
      
    nodeGroup.filter((d: any) => !d.isCenter && (d.freshness_label === 'Stale' || d.freshness_label === 'Aging'))
      .append("animate")
      .attr("attributeName", "opacity")
      .attr("values", "0.8;0;0.8")
      .attr("dur", (d: any) => d.freshness_label === 'Stale' ? "1.5s" : "3s")
      .attr("repeatCount", "indefinite");

    // Main node circle
    nodeGroup.append("circle")
      .attr("r", (d: any) => d.radius)
      .attr("fill", (d: any) => d.color)
      .attr("stroke", (d: any) => d.isCenter ? "none" : d.id === selected_skill_id ? "white" : "rgba(255,255,255,0.2)")
      .attr("stroke-width", d => d.id === selected_skill_id ? 3 : 1);

    // Labels
    nodeGroup.append("text")
      .text((d: any) => d.name)
      .attr("y", (d: any) => d.radius + 15)
      .attr("text-anchor", "middle")
      .attr("fill", "rgba(255,255,255,0.8)")
      .attr("font-size", (d: any) => d.isCenter ? "14px" : "12px")
      .attr("font-weight", "bold");
      
    // Tooltips
    nodeGroup.append("title")
      .text((d: any) => {
        if (d.isCenter) return "You";
        return `${d.name}\nScore: ${d.decay_score}/100\nUsed: ${d.days_since_used} days ago`;
      });

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      nodeGroup
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [skills, filter, selected_skill_id]);

  return (
    <div className="bg-white/[0.08] backdrop-blur-md border border-white/20 rounded-3xl p-6 mb-6 shadow-[0_8px_32px_rgba(9,44,92,0.25)]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white uppercase tracking-wider">Skill Genome Graph</h2>
        <div className="flex gap-2">
          {['all', 'fresh', 'aging', 'stale'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
                filter === f 
                  ? 'bg-white/20 border-white/40 text-white' 
                  : 'bg-white/5 border-transparent text-white/50 hover:text-white hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div ref={containerRef} className="w-full relative rounded-2xl overflow-hidden bg-[#092c5c]/40 border border-white/5" />
    </div>
  );
}
