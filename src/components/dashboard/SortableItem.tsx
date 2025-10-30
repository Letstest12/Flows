"use client"

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GripVertical, Pencil, Trash2, ExternalLink, Star } from 'lucide-react';
import { Link } from '@/lib/types';
import { getLinkIcon } from '@/lib/linkIcons';
import { Badge } from '@/components/ui/badge';

interface SortableItemProps {
  link: Link;
  onEdit: () => void;
  onDelete: () => void;
}

export function SortableItem({ link, onEdit, onDelete }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: link.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const IconComponent = getLinkIcon(link.icon);
  const layout = link.layout || 'classic';

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className="p-2.5 flex items-center gap-2 hover:shadow-md transition-shadow"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-1"
      >
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </div>

      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        {link.thumbnail && layout === 'featured' ? (
          <div className="flex-shrink-0 w-10 h-10 rounded overflow-hidden">
            <img
              src={link.thumbnail}
              alt={link.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="flex-shrink-0">
            <IconComponent className="h-4 w-4" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-sm truncate">{link.title}</h4>
            {layout === 'featured' && (
              <Badge variant="secondary" className="text-xs px-1.5 py-0">
                <Star className="h-3 w-3 mr-0.5" />
                Featured
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground truncate">{link.url}</p>
        </div>
        <div className="flex-shrink-0 text-xs text-muted-foreground">
          {link.clickCount} clicks
        </div>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onEdit}
          title="Edit link"
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onDelete}
          title="Delete link"
        >
          <Trash2 className="h-3.5 w-3.5 text-destructive" />
        </Button>
      </div>
    </Card>
  );
}